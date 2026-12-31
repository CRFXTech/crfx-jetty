function initializeMinimalTooltips(){
 const tooltip=document.createElement("div");
 tooltip.id="appTooltip";
 tooltip.className="app-tooltip";
 tooltip.setAttribute("role","tooltip");
 tooltip.setAttribute("aria-hidden","true");
 document.body.appendChild(tooltip);

 let activeTrigger=null,showFrame=0;
 const selector=".tooltip-trigger[data-tooltip]";
 const canHover=window.matchMedia("(hover: hover)");

 function getTrigger(target){
  return target instanceof Element?target.closest(selector):null;
 }

 function isEnabled(trigger){
  return trigger&&trigger.isConnected&&trigger.dataset.tooltip.trim()&&
   (!trigger.matches(".nav-item")||document.body.classList.contains("sidebar-collapsed"));
 }

 function describe(trigger,enabled){
  const ids=(trigger.getAttribute("aria-describedby")||"").split(/\s+/).filter(Boolean);
  const next=enabled?Array.from(new Set(ids.concat(tooltip.id))):ids.filter(id=>id!==tooltip.id);
  if(next.length)trigger.setAttribute("aria-describedby",next.join(" "));
  else trigger.removeAttribute("aria-describedby");
 }

 function position(trigger){
  const rect=trigger.getBoundingClientRect();
  const width=tooltip.getBoundingClientRect().width;
  const height=tooltip.getBoundingClientRect().height;
  const right=rect.right+10;
  const placeLeft=right+width>window.innerWidth-8;
  const left=placeLeft?Math.max(8,rect.left-width-10):Math.min(right,window.innerWidth-width-8);
  const centerY=rect.top+rect.height/2;
  const top=Math.max(height/2+8,Math.min(centerY,window.innerHeight-height/2-8));
  tooltip.classList.toggle("is-left",placeLeft);
  tooltip.style.left=`${left}px`;
  tooltip.style.top=`${top}px`;
 }

 function hide(){
  if(showFrame)cancelAnimationFrame(showFrame);
  showFrame=0;
  if(activeTrigger)describe(activeTrigger,false);
  activeTrigger=null;
  tooltip.classList.remove("is-visible");
  tooltip.setAttribute("aria-hidden","true");
 }

 function show(trigger){
  if(!isEnabled(trigger)){if(activeTrigger===trigger)hide();return}
  if(activeTrigger!==trigger){
   hide();
   activeTrigger=trigger;
   tooltip.textContent=trigger.dataset.tooltip.trim();
   tooltip.setAttribute("aria-hidden","false");
   describe(trigger,true);
  }
  position(trigger);
  if(!tooltip.classList.contains("is-visible")){
   showFrame=requestAnimationFrame(()=>{showFrame=0;if(activeTrigger===trigger)tooltip.classList.add("is-visible")});
  }
 }

 function onPointerOver(event){
  if(event.pointerType==="touch"||!canHover.matches)return;
  show(getTrigger(event.target));
 }

 function onPointerOut(event){
  const trigger=getTrigger(event.target);
  if(!trigger||trigger!==activeTrigger||getTrigger(event.relatedTarget)===trigger)return;
  if(trigger.matches(":focus-visible"))return;
  hide();
 }

 function onFocusIn(event){
  const trigger=getTrigger(event.target);
  if(trigger&&trigger.matches(":focus-visible"))show(trigger);
 }

 function onFocusOut(event){
  const trigger=getTrigger(event.target);
  if(!trigger||trigger!==activeTrigger||getTrigger(event.relatedTarget)===trigger)return;
  if(canHover.matches&&trigger.matches(":hover"))return;
  hide();
 }

 function onScrollOrResize(){
  if(activeTrigger&&!isEnabled(activeTrigger))hide();
  else if(activeTrigger)position(activeTrigger);
 }

 document.addEventListener("pointerover",onPointerOver);
 document.addEventListener("pointerout",onPointerOut);
 document.addEventListener("focusin",onFocusIn);
 document.addEventListener("focusout",onFocusOut);
 document.addEventListener("scroll",onScrollOrResize,true);
 window.addEventListener("resize",onScrollOrResize);

 const observer=new MutationObserver(()=>{
  if(activeTrigger&&!isEnabled(activeTrigger))hide();
  else if(activeTrigger)position(activeTrigger);
 });
 observer.observe(document.body,{attributes:true,attributeFilter:["class","data-tooltip"],childList:true,subtree:true});

 function cleanup(){
  hide();
  observer.disconnect();
  document.removeEventListener("pointerover",onPointerOver);
  document.removeEventListener("pointerout",onPointerOut);
  document.removeEventListener("focusin",onFocusIn);
  document.removeEventListener("focusout",onFocusOut);
  document.removeEventListener("scroll",onScrollOrResize,true);
  window.removeEventListener("resize",onScrollOrResize);
  tooltip.remove();
  window.removeEventListener("pagehide",cleanup);
 }

 window.addEventListener("pagehide",cleanup,{once:true});
 return cleanup;
}
