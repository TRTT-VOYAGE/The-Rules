#!/usr/bin/env node
import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
const login = process.env.GITHUB_ACCOUNT_LOGIN ?? "TRTT-VOYAGE";
const repository = process.env.GITHUB_REPOSITORY ?? "TRTT-VOYAGE/TheRules";
const token = process.env.PROFILE_READ_TOKEN || process.env.GITHUB_TOKEN;
const output = process.env.OUTPUT_FILE ?? "site/data/dashboard.json";
if (!token) throw new Error("GITHUB_TOKEN is required");
const headers = { Accept:"application/vnd.github+json", Authorization:\`Bearer \${token}\`, "X-GitHub-Api-Version":"2022-11-28" };
async function rest(path) {
  const response = await fetch(\`https://api.github.com\${path}\`, {headers});
  if (!response.ok) throw new Error(\`GitHub REST \${response.status} for \${path}: \${await response.text()}\`);
  return response.json();
}
async function graphql(query, variables) {
  const response = await fetch("https://api.github.com/graphql", {method:"POST",headers:{...headers,"Content-Type":"application/json"},body:JSON.stringify({query,variables})});
  if (!response.ok) throw new Error(\`GitHub GraphQL \${response.status}: \${await response.text()}\`);
  const payload = await response.json();
  if (payload.errors?.length) throw new Error(\`GitHub GraphQL errors: \${payload.errors.map(item=>item.message).join("; ")}\`);
  return payload.data;
}
const profile = await rest(\`/users/\${encodeURIComponent(login)}\`);
if (profile.login?.toLowerCase() !== login.toLowerCase()) throw new Error("GitHub account mismatch");
const repositories = [];
for (let page=1; page<=20; page+=1) {
  const batch = await rest(\`/users/\${encodeURIComponent(login)}/repos?type=owner&sort=updated&direction=desc&per_page=100&page=\${page}\`);
  if (!Array.isArray(batch)) throw new Error("Repository endpoint returned a non-array response");
  repositories.push(...batch.filter(item=>!item.private));
  if (batch.length<100) break;
  if (page===20) throw new Error("Repository pagination safety limit reached; refusing incomplete metrics");
}
const uniqueRepos = [...new Map(repositories.map(item=>[item.full_name,item])).values()];
if (uniqueRepos.length!==repositories.length) throw new Error("Duplicate public repository records detected");
if (uniqueRepos.some(item=>item.owner?.login?.toLowerCase()!==login.toLowerCase()||item.private)) throw new Error("Unexpected owner or private repository in public data");
const to = new Date();
const from = new Date(to.getTime()-365*24*60*60*1000);
const contributionData = await graphql(\`
 query ContributionCalendar($login:String!,$from:DateTime!,$to:DateTime!) {
  user(login:$login) { contributionsCollection(from:$from,to:$to) {
   contributionCalendar { totalContributions weeks { contributionDays { date weekday contributionCount } } }
  } }
 }\`,{login,from:from.toISOString(),to:to.toISOString()});
const calendar = contributionData.user?.contributionsCollection?.contributionCalendar;
if (!calendar||!Array.isArray(calendar.weeks)||!calendar.weeks.length) throw new Error("GitHub returned no valid contribution calendar");
const days = calendar.weeks.flatMap(week=>week.contributionDays);
if (!days.length||days.some(day=>!/^\d{4}-\d{2}-\d{2}$/.test(day.date)||!Number.isInteger(Number(day.contributionCount))||Number(day.contributionCount)<0)) throw new Error("Contribution calendar contains invalid records");
const pullRequests=[];
for(let page=1;page<=20;page+=1){
 const batch=await rest(\`/repos/\${repository}/pulls?state=all&sort=created&direction=desc&per_page=100&page=\${page}\`);
 if(!Array.isArray(batch)) throw new Error("Pull request endpoint returned a non-array response");
 pullRequests.push(...batch);
 if(batch.length<100) break;
 if(page===20) throw new Error("PR pagination safety limit reached; refusing incomplete PR metrics");
}
const prs=pullRequests.map(pr=>({number:pr.number,title:pr.title,url:pr.html_url,state:pr.state,draft:Boolean(pr.draft),createdAt:pr.created_at,updatedAt:pr.updated_at,mergedAt:pr.merged_at,closedAt:pr.closed_at,author:pr.user?.login??"unknown"}));
const merged=prs.filter(pr=>Boolean(pr.mergedAt)), open=prs.filter(pr=>pr.state==="open"), closed=prs.filter(pr=>pr.state==="closed"&&!pr.mergedAt);
const sum=key=>uniqueRepos.reduce((total,item)=>total+(Number(item[key])||0),0);
const languages=new Map();
for(const item of uniqueRepos) if(item.language) languages.set(item.language,(languages.get(item.language)||0)+1);
const topLanguages=[...languages.entries()].sort((a,b)=>b[1]-a[1]).slice(0,7).map(([name,count])=>({name,count}));
const topRepos=[...uniqueRepos].sort((a,b)=>(Number(b.stargazers_count)||0)-(Number(a.stargazers_count)||0)).slice(0,6).map(item=>({name:item.name,url:item.html_url,stars:item.stargazers_count,forks:item.forks_count,updatedAt:item.updated_at}));
const recentRepos=[...uniqueRepos].sort((a,b)=>Date.parse(b.updated_at)-Date.parse(a.updated_at)).slice(0,6).map(item=>({name:item.name,url:item.html_url,stars:item.stargazers_count,updatedAt:item.updated_at}));
const capturedAt=new Date().toISOString();
const payload={
 schemaVersion:1,tenant:{id:"tenant-001",name:"TRTT VOYAGE",account:login},capturedAt,
 source:{account:\`https://api.github.com/users/\${login}\`,repositories:\`https://api.github.com/users/\${login}/repos\`,contributions:"https://api.github.com/graphql · user.contributionsCollection",pullRequests:\`https://api.github.com/repos/\${repository}/pulls\`,visibility:"Public repositories and GitHub contribution calendar available to configured token"},
 account:{login:profile.login,name:profile.name,avatarUrl:profile.avatar_url,url:profile.html_url,bio:profile.bio,followers:Number(profile.followers)||0,following:Number(profile.following)||0,publicRepositories:uniqueRepos.length},
 repositories:{total:uniqueRepos.length,stars:sum("stargazers_count"),forks:sum("forks_count"),languages:topLanguages,top:topRepos,recentlyUpdated:recentRepos},
 contributions:{total:Number(calendar.totalContributions),from:from.toISOString(),to:to.toISOString(),days},
 pullRequests:{repository,url:\`https://github.com/\${repository}/pulls\`,total:prs.length,open:open.length,merged:merged.length,closedWithoutMerge:closed.length,recent:prs.slice(0,12)}
};
if(!Number.isInteger(payload.contributions.total)||payload.contributions.total<0) throw new Error("Invalid contribution total");
await mkdir(dirname(output),{recursive:true});
await writeFile(output,JSON.stringify(payload,null,2)+"\n","utf8");
console.log(JSON.stringify({account:login,publicRepositories:uniqueRepos.length,contributions:payload.contributions.total,pullRequests:prs.length,capturedAt,output}));
