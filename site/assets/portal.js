const portalSearch=document.getElementById("portal-search");
const portalCards=[...document.querySelectorAll("[data-search-card]")];
const portalSearchStatus=document.getElementById("portal-search-status");
if(portalSearch&&portalSearchStatus){
  portalSearch.addEventListener("input",()=>{
    const query=portalSearch.value.trim().toLocaleLowerCase();
    let visible=0;
    for(const card of portalCards){
      const haystack=(card.dataset.search+" "+card.textContent).toLocaleLowerCase();
      const matches=!query||haystack.includes(query);
      card.hidden=!matches;
      if(matches)visible++;
    }
    portalSearchStatus.textContent=query
      ? visible+" of "+portalCards.length+" portal areas match “"+portalSearch.value.trim()+"”."
      : "Showing all "+portalCards.length+" portal areas.";
  });
}