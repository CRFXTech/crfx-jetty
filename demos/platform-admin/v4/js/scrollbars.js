function bindAutoHideScrollbars(root=document){
 const selector=".content,.nav,.tabs,.table-wrap,.modal-body";
 const timers=new Map(),managedTabindex=new WeakSet();
 let disposed=false;

 function update(el){
  if(!el.isConnected)return;
  const overflowY=el.scrollHeight>el.clientHeight+1,overflowX=el.scrollWidth>el.clientWidth+1;
  el.classList.toggle("has-overflow-y",overflowY);
  el.classList.toggle("has-overflow-x",overflowX);
  el.classList.toggle("is-at-top",!overflowY||el.scrollTop<=1);
  el.classList.toggle("is-at-bottom",!overflowY||el.scrollTop+el.clientHeight>=el.scrollHeight-1);
  el.classList.toggle("is-at-left",!overflowX||el.scrollLeft<=1);
  el.classList.toggle("is-at-right",!overflowX||el.scrollLeft+el.clientWidth>=el.scrollWidth-1);
  if((overflowX||overflowY)&&el.getAttribute("tabindex")===null){el.tabIndex=0;managedTabindex.add(el)}
  else if(!overflowX&&!overflowY&&managedTabindex.has(el)){el.removeAttribute("tabindex");managedTabindex.delete(el)}
 }

 function scan(node){
  if(node.nodeType!==1&&node.nodeType!==9)return;
  if(node.nodeType===1&&node.matches(selector))node.classList.add("crfx-scroll");
  node.querySelectorAll(selector).forEach(el=>el.classList.add("crfx-scroll"));
  if(node.nodeType===1&&node.classList.contains("crfx-scroll"))update(node);
  node.querySelectorAll(".crfx-scroll").forEach(update);
 }

 function onScroll(event){
  const el=event.target;
  if(!el||!el.classList||!el.classList.contains("crfx-scroll"))return;
  update(el);
  el.classList.add("is-scrolling");
  const oldTimer=timers.get(el);
  if(oldTimer)clearTimeout(oldTimer);
  timers.set(el,setTimeout(()=>{
   timers.delete(el);
   if(el.isConnected)el.classList.remove("is-scrolling");
  },800));
 }

 function onResize(){scan(root)}
 scan(root);
 root.addEventListener("scroll",onScroll,true);
 window.addEventListener("resize",onResize);
 const observer=new MutationObserver(records=>records.forEach(record=>{
  record.addedNodes.forEach(scan);
  let parent=record.target.nodeType===1?record.target:record.target.parentElement;
  while(parent&&root.contains(parent)){
   if(parent.matches(selector)){parent.classList.add("crfx-scroll");update(parent)}
   parent=parent.parentElement;
  }
 }));
 observer.observe(root.nodeType===9?root.documentElement:root,{childList:true,subtree:true});
 function cleanup(){
  if(disposed)return;
  disposed=true;
  observer.disconnect();
  root.removeEventListener("scroll",onScroll,true);
  window.removeEventListener("resize",onResize);
  timers.forEach(clearTimeout);
  timers.clear();
  window.removeEventListener("pagehide",cleanup);
 }
 window.addEventListener("pagehide",cleanup,{once:true});
 return cleanup;
}
