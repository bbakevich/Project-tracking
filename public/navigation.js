// Navigation only changes visibility; it never recreates forms or changes saved records.
const viewTabs = [...document.querySelectorAll('[data-view]')];
function showView(name, focus = false) {
  for (const tab of viewTabs) {
    const active = tab.dataset.view === name;
    tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden=!active;
    if(active && focus)tab.focus();
  }
}
for (const tab of viewTabs) {
  tab.onclick=()=>showView(tab.dataset.view);
  tab.onkeydown=event=>{
    const index=viewTabs.indexOf(tab);let next;
    if(event.key==='ArrowRight')next=(index+1)%viewTabs.length;
    if(event.key==='ArrowLeft')next=(index-1+viewTabs.length)%viewTabs.length;
    if(event.key==='Home')next=0;
    if(event.key==='End')next=viewTabs.length-1;
    if(next!==undefined){event.preventDefault();showView(viewTabs[next].dataset.view,true);}
  };
}
for(const button of document.querySelectorAll('[data-open-view]'))button.onclick=()=>showView(button.dataset.openView,true);
