'use strict';
// Open only on explicit blocked action, never while rendering or changing an input.
const prerequisiteDialog=document.getElementById('prerequisiteDialog');
let prerequisiteReturnFocus=null;
function showPrerequisite(title,message){
 if(prerequisiteDialog.open)return;
 prerequisiteReturnFocus=document.activeElement;
 document.getElementById('prerequisiteTitle').textContent=title;
 document.getElementById('prerequisiteMessage').textContent=message;
 prerequisiteDialog.showModal();
 document.getElementById('closePrerequisite').focus();
}
document.getElementById('closePrerequisite').onclick=()=>prerequisiteDialog.close();
prerequisiteDialog.addEventListener('close',()=>{if(prerequisiteReturnFocus?.isConnected)prerequisiteReturnFocus.focus({preventScroll:true});prerequisiteReturnFocus=null;});
