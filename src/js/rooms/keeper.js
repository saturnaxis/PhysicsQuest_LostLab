'use strict';
// Independent archival records, not evidence of historic causation or a core award.
const keeperRecords410=Object.freeze({
 ledger:{id:'keeper-duty-ledger',title:'Keeper’s duty ledger',text:'The Director requests that the eastern relay remain serviceable. Retain the working copies under station cover until the instruments have been checked. — Director Harlan'},
 letter:{id:'keeper-folded-letter',title:'Folded letter',text:'Keep the original marked readings, even if a revised sheet is dispatched. The comparison must be made against the record of the instrument itself. — M. Vale'},
 receipt:{id:'keeper-receipt-jacket',title:'Dispatch receipt jacket',text:'Two covers received separately: Director’s report and M. Vale’s working copy. Entry for joint comparison: [blank]. — E. Okafor, station keeper'}
});
function keeperHasKey410(progress){return progress.clues['keeper-key']===true;}
function keeperIsUnlocked410(progress){return keeperHasKey410(progress)&&progress.clues['keeper-cabinet-unlocked']===true;}
function keeperTakeKey410(progress){if(keeperHasKey410(progress))return false;progress.clues['keeper-key']=true;return true;}
function keeperUnlock410(progress){if(!keeperHasKey410(progress)||keeperIsUnlocked410(progress))return false;progress.clues['keeper-cabinet-unlocked']=true;return true;}
function keeperDoorScene(){return '<div class="scene keeper-scene keeper-door-scene"><img class="keeper-art" src="assets/keeper-door-410.webp" alt="A closed oak door on the western wall of the Survey Office"><button id="keeperDoor" type="button" class="discovery-target station-direction keeper-entrance" data-cursor="forward" aria-label="Enter keeper’s office"></button></div>';}
function keeperScene(){return '<div class="scene keeper-scene"><img class="keeper-art" src="assets/keeper-office-410.webp" alt="The keeper’s office: cabinet to the left and writing desk to the right"><button id="keeperLedger" type="button" class="discovery-target keeper-ledger" data-cursor="book" aria-label="Inspect the duty ledger"></button><button id="keeperDesk" type="button" class="discovery-target keeper-desk" data-cursor="drawer" aria-label="Open the desk drawer"></button><button id="keeperCabinet" type="button" class="discovery-target keeper-cabinet" data-cursor="drawer" aria-label="Inspect the records cabinet"></button></div>';}
function keeperDetails(){return '<dialog id="keeperDetail" class="survey-detail keeper-detail" aria-labelledby="keeperTitle"><div class="dialog-head"><h2 id="keeperTitle"></h2><button type="button" id="keeperClose" autofocus>Close</button></div><div id="keeperContents"></div></dialog>';}
function keeperStorage410(kind,hasKey){if(kind==='desk')return '<div class="keeper-storage"><img src="assets/keeper-drawer-410.webp" alt="The open desk drawer contains a folded letter and '+(hasKey?'the place where a key lay':'a brass key')+'"><button type="button" class="discovery-target keeper-letter-target" data-cursor="inspect" id="keeperLetter" aria-label="Read folded letter"></button>'+(hasKey?'<span class="keeper-key-removed" aria-hidden="true"></span>':'<button type="button" class="discovery-target keeper-key-target" data-cursor="take" id="keeperTakeKey" aria-label="Take brass cabinet key"></button>')+'</div><p class="keeper-status" role="status">'+(hasKey?'Brass cabinet key collected.':'')+'</p>';
 return '<div class="keeper-storage"><img src="assets/keeper-cabinet-410.webp" alt="Open wooden archive cabinet with a receipt jacket on its shelf"><button type="button" class="discovery-target keeper-receipt-target" data-cursor="inspect" id="keeperReceipt" aria-label="Inspect dispatch receipt jacket"></button></div>';}
function bindKeeper(){
 const dialog=$('keeperDetail'),content=$('keeperContents'),heading=$('keeperTitle');let opener;
 const close=$('keeperClose');close.onclick=()=>dialog.close();dialog.addEventListener('close',()=>opener?.focus({preventScroll:true}));
 function show(trigger,title,paint){opener=trigger;heading.textContent=title;paint();stationAmbient.cue('paper');dialog.showModal();}
 function read(key,back){const e=keeperRecords410[key];record(e.id,e.title,e.text);heading.textContent=e.title;content.innerHTML='<article class="keeper-record"><h3>'+esc(e.title)+'</h3><p>'+esc(e.text)+'</p></article>'+(back?'<button type="button" id="keeperReturnStorage">Return to '+(key==='letter'?'drawer':'cabinet')+'</button>':'');if(back)$('keeperReturnStorage').onclick=back;stationAmbient.cue('paper');close.focus();}
 function desk(){heading.textContent='Desk drawer';content.innerHTML=keeperStorage410('desk',keeperHasKey410(state));$('keeperLetter').onclick=()=>read('letter',desk);if($('keeperTakeKey'))$('keeperTakeKey').onclick=()=>{if(keeperTakeKey410(state)){save();stationAmbient.cue('latch');}desk();$('keeperLetter').focus();};}
 function cabinet(){heading.textContent='Records cabinet';if(keeperIsUnlocked410(state)){content.innerHTML=keeperStorage410('cabinet',true);$('keeperReceipt').onclick=()=>read('receipt',cabinet);return;}
 content.innerHTML='<p class="keeper-lock-status" role="status">The cabinet is locked.</p>'+(keeperHasKey410(state)?'<button type="button" id="keeperUnlock">Use brass cabinet key</button>':'');if($('keeperUnlock'))$('keeperUnlock').onclick=()=>{if(keeperUnlock410(state)){save();stationAmbient.cue('latch');}cabinet();$('keeperReceipt').focus();};}
 $('keeperLedger').onclick=e=>show(e.currentTarget,keeperRecords410.ledger.title,()=>read('ledger'));
 $('keeperDesk').onclick=e=>show(e.currentTarget,'Desk drawer',desk);
 $('keeperCabinet').onclick=e=>show(e.currentTarget,'Records cabinet',cabinet);
}
if(typeof module==='object')module.exports={keeperRecords410,keeperHasKey410,keeperIsUnlocked410,keeperTakeKey410,keeperUnlock410,keeperStorage410};
