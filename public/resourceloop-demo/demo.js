'use strict';
const tabs=Array.from(document.querySelectorAll('[data-tab]'));
const panels=Array.from(document.querySelectorAll('.panel'));
function showTab(id,updateHash=false){if(!panels.some(panel=>panel.id===id))return;panels.forEach(panel=>panel.hidden=panel.id!==id);tabs.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.tab===id)));if(updateHash)history.replaceState(null,'','#'+id);}
tabs.forEach(button=>button.addEventListener('click',()=>showTab(button.dataset.tab,true)));
if(location.hash)showTab(location.hash.slice(1));
window.addEventListener('hashchange',()=>showTab(location.hash.slice(1)||'project'));
const cases={X:['47.000 €','56.500 €'],Y:['48.000 €','57.500 €']};
document.querySelectorAll('[data-case]').forEach(button=>button.addEventListener('click',()=>{const values=cases[button.dataset.case];if(!values)return;document.getElementById('cost-a').textContent=values[0];document.getElementById('cost-b').textContent=values[1];document.querySelectorAll('[data-case]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));}));