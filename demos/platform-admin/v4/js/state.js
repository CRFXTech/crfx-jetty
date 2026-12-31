function readPreference(key,fallback){try{const value=localStorage.getItem(key);return value===null?fallback:value}catch(error){console.warn(`Unable to read ${key} from localStorage.`,error);return fallback}}
function writePreference(key,value){try{localStorage.setItem(key,value)}catch(error){console.error(`Unable to persist ${key} in localStorage.`,error)}}
function setTheme(theme,persist){const selected=theme==="light"?"light":"dark";document.documentElement.dataset.theme=selected;const button=document.getElementById("themeToggle");if(button){const next=selected==="dark"?"Light mode":"Dark mode";button.querySelector("span").textContent=next;button.setAttribute("aria-label",`Switch to ${next.toLowerCase()}`);button.setAttribute("aria-pressed",selected==="light"?"true":"false")}if(persist)writePreference("crfx-platform-theme",selected)}
function setSidebarCollapsed(collapsed,persist){document.body.classList.toggle("sidebar-collapsed",collapsed);const button=document.getElementById("sidebarToggle");if(button){const label=collapsed?"Expand sidebar":"Collapse sidebar";button.setAttribute("aria-label",label);button.setAttribute("data-tooltip",collapsed?"Expand Rail":"Collapse Rail");button.setAttribute("aria-expanded",collapsed?"false":"true")}if(persist)writePreference("crfx-sidebar-collapsed",collapsed?"true":"false")}
function initializeAppearance(){
 setTheme(readPreference("crfx-platform-theme","dark"),false);
 setSidebarCollapsed(readPreference("crfx-sidebar-collapsed","false")==="true",false);
 document.getElementById("themeToggle").addEventListener("click",()=>setTheme(document.documentElement.dataset.theme==="dark"?"light":"dark",true));
 document.getElementById("sidebarToggle").addEventListener("click",()=>setSidebarCollapsed(!document.body.classList.contains("sidebar-collapsed"),true));
}
