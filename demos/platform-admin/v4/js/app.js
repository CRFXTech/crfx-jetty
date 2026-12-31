function initializeApp(){
 bindAutoHideScrollbars();
 renderSidebar();
 renderTopbar();
 renderModalShell();
 initializeAppearance();
 document.getElementById("globalSearch").addEventListener("keydown",e=>{if(e.key==="Enter"){let q=e.currentTarget.value.trim().toLowerCase();go("P02");setTimeout(()=>{let f=document.getElementById("tenantFilter");if(f){f.value=q;f.dispatchEvent(new Event("input"))}},0)}});
 document.getElementById("filterToggle").addEventListener("click",()=>{let bar=document.querySelector("#content .toolbar");if(bar)bar.classList.toggle("hidden");else toast("No additional filters on this page")});
 window.addEventListener("hashchange",render);
 window.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
 render();
 initializeMinimalTooltips();
}
initializeApp();
