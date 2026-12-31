function renderModalShell(){
 document.getElementById("modalMount").innerHTML=`<div class="overlay" id="modalOverlay" onclick="if(event.target===this)closeModal()"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle"><div class="modal-head"><div><h2 id="modalTitle"></h2><p id="modalDescription"></p></div><button class="xbtn tooltip-trigger" onclick="closeModal()" aria-label="Close" data-tooltip="Close">×</button></div><div class="modal-body" id="modalBody"></div><div class="modal-foot" id="modalFoot"></div></section></div>`;
}
function openModal(title,description,body,foot){document.getElementById("modalTitle").textContent=title;document.getElementById("modalDescription").textContent=description||"";document.getElementById("modalBody").innerHTML=body;document.getElementById("modalFoot").innerHTML=foot;document.getElementById("modalOverlay").classList.add("open")}
function closeModal(){document.getElementById("modalOverlay").classList.remove("open")}
