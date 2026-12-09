const DATA_URL="./data/dashboard.json";
const number=value=>new Intl.NumberFormat("en-US").format(Number(value)||0);
const dateTime=value=>value?new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Rome",day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",hour12:false,timeZoneName:"short"}).format(new Date(value)):"—";
const byId=id=>document.getElementById(id);
const setText=(id,value)=>{byId(id).textContent=value;};
const link=(url,label)=>{const a=document.createElement("a");a.href=url;a.textContent=label;a.target="_blank";a.rel="noopener noreferrer";return a;};
function renderCalendar(days){
 const target=byId("calendar");target.replaceChildren();const max=Math.max(1,...days.map(item=>Number(item.contributionCount)||0));
 for(const day of days){const count=Number(day.contributionCount)||0;const level=count===0?0:Math.min(4,Math.max(1,Math.ceil(count/max*4)));const cell=document.createElement("span");cell.className="day";cell.dataset.level=String(level);cell.dataset.tip=count+" contributions · "+day.date;cell.setAttribute("aria-label",cell.dataset.tip);target.append(cell);}
 target.setAttribute("aria-label","Contribution calendar with "+days.length+" days");
}
function renderRepositories(items,id,recent=false){
 const target=byId(id);target.replaceChildren();
 for(const repo of items){const row=document.createElement("div");row.className=recent?"recent-item":"repo-item";row.append(link(repo.url,repo.name));const detail=document.createElement("span");detail.textContent=recent?"Updated "+dateTime(repo.updatedAt):"★ "+number(repo.stars)+" · Forks "+number(repo.forks);row.append(detail);target.append(row);}
 if(!items.length)target.textContent="No public repositories returned.";
}
function renderLanguages(items){
 const target=byId("languages");target.replaceChildren();const max=Math.max(1,...items.map(item=>item.count));
 for(const item of items){const row=document.createElement("div");row.className="language-row";const name=document.createElement("span");name.textContent=item.name;const track=document.createElement("span");track.className="language-track";const fill=document.createElement("i");fill.style.width=Math.round(item.count/max*100)+"%";track.append(fill);const count=document.createElement("span");count.textContent=number(item.count);row.append(name,track,count);target.append(row);}
}
function renderPullRequests(data){
 for(const [id,value] of [["pr-total",data.total],["pr-open",data.open],["pr-merged",data.merged],["pr-closed",data.closedWithoutMerge]])setText(id,number(value));
 setText("pr-repository",data.repository+" · all available pull request records");
 const body=byId("pr-table");body.replaceChildren();
 for(const pr of data.recent){const row=document.createElement("tr");const numberCell=document.createElement("td");numberCell.append(link(pr.url,"#"+pr.number+" · "+pr.title));const author=document.createElement("td");author.textContent=pr.author;const opened=document.createElement("td");opened.textContent=dateTime(pr.createdAt);const merged=document.createElement("td");merged.textContent=dateTime(pr.mergedAt);const stateCell=document.createElement("td");const state=document.createElement("span");state.className="state "+(pr.mergedAt?"merged":pr.state==="open"?"open":"closed");state.textContent=pr.mergedAt?"MERGED":pr.state.toUpperCase();stateCell.append(state);row.append(numberCell,author,opened,merged,stateCell);body.append(row);}
 if(!data.recent.length){const row=document.createElement("tr");const cell=document.createElement("td");cell.colSpan=5;cell.className="empty";cell.textContent="No pull requests returned.";row.append(cell);body.append(row);}
}
async function loadDashboard(){
 setText("data-status","Fetching latest published snapshot…");
 const response=await fetch(DATA_URL+"?v="+Date.now(),{cache:"no-store"});
 if(!response.ok)throw new Error("Dashboard data unavailable (HTTP "+response.status+")");
 const data=await response.json();
 if(data.schemaVersion!==1||!data.account||!data.contributions||!data.pullRequests)throw new Error("Dashboard data schema validation failed");
 setText("account-name",data.account.name||data.account.login);setText("account-link","@"+data.account.login+" ↗");byId("account-link").href=data.account.url;byId("avatar").src=data.account.avatarUrl;byId("avatar").alt=data.account.login+" avatar";setText("account-bio",data.account.bio||"Truth · Code · Love");
 setText("contribution-total",number(data.contributions.total));setText("calendar-total",number(data.contributions.total));setText("repo-total",number(data.repositories.total));setText("star-total",number(data.repositories.stars));setText("follower-total",number(data.account.followers));setText("fork-total",number(data.repositories.forks));setText("language-total",number(data.repositories.languages.length));
 renderCalendar(data.contributions.days);renderRepositories(data.repositories.top,"top-repositories");renderRepositories(data.repositories.recentlyUpdated,"recent-repositories",true);renderLanguages(data.repositories.languages);renderPullRequests(data.pullRequests);
 setText("last-updated","Snapshot: "+dateTime(data.capturedAt));setText("footer-time","Captured "+dateTime(data.capturedAt));
 const age=(Date.now()-new Date(data.capturedAt).getTime())/60000;setText("data-status",age>45?"Published snapshot is older than 45 minutes":"GitHub data snapshot loaded");byId("data-status").style.color=age>45?"#e98baf":"#67d9a1";
}
byId("refresh").addEventListener("click",async()=>{const button=byId("refresh");button.disabled=true;try{await loadDashboard();}catch(error){setText("data-status",error.message);}finally{button.disabled=false;}});
loadDashboard().catch(error=>{setText("data-status",error.message);setText("last-updated","No verified snapshot available");});
