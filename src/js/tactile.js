'use strict';

// A drag previews the part. Only a completed drop commits anything to the save.
function bindTactileDrag(button, {preview, clear, drop, activate}) {
    let drag = null;
    let suppressClick = false;
    button.ondragstart = event => event.preventDefault();
    button.onpointerdown = event => {
        if (!event.isPrimary || event.button !== 0 || button.disabled || drag) return;
        suppressClick = false;
        drag = {id: event.pointerId, x: event.clientX, y: event.clientY, moved: false};
        button.setPointerCapture(event.pointerId);
    };
    button.onpointermove = event => {
        if (drag?.id !== event.pointerId) return;
        const dx = event.clientX - drag.x;
        const dy = event.clientY - drag.y;
        if (!drag.moved && Math.hypot(dx, dy) < 6) return;
        drag.moved = true;
        preview(event, dx, dy);
    };
    button.onpointerup = event => {
        if (drag?.id !== event.pointerId) return;
        const {moved, x, y} = drag;
        drag = null;
        clear();
        if (moved) {
            suppressClick = true;
            drop(event, event.clientX - x, event.clientY - y);
        }
    };
    button.onpointercancel = button.onlostpointercapture = event => {
        if (drag?.id !== event.pointerId) return;
        drag = null;
        suppressClick = true;
        clear();
    };
    button.onclick = event => {
        if (event.detail && suppressClick) {
            suppressClick = false;
            return;
        }
        activate();
    };
}

// Direct manipulation of a physical control. Fraction is measured in artwork space;
// committed model actions are shared with the click/keyboard alternative.
function bindMechanicalStroke(node,{axis='y',direction=1,travel=()=>Math.max(24,node.getBoundingClientRect().height*.5),preview,commit,activate}={}){
 if(!node||typeof node.setPointerCapture!=='function')return;
 const action=activate||node.onclick;
 bindTactileDrag(node,{activate:()=>action?.(),preview:(e,dx,dy)=>{
  const n=(axis==='x'?dx:dy)*(typeof direction==='function'?direction():direction)/Math.max(1,travel());
  if(preview)preview(Math.max(0,Math.min(1,n)));else node.style.setProperty('--mechanical-travel',Math.max(0,Math.min(1,n)));
 },clear:()=>{if(preview)preview(0);else node.style.removeProperty('--mechanical-travel');},
 drop:(e,dx,dy)=>{const n=(axis==='x'?dx:dy)*(typeof direction==='function'?direction():direction)/Math.max(1,travel());if(n>=.55)(commit||action)?.();}});
 node.classList.add('tactile-stroke');
}
function bindMechanicalLever(id, direction=1){
 const node=$(id);if(!node||typeof node.setPointerCapture!=='function')return;
 bindMechanicalStroke(node,{direction,travel:()=>28});
}
// Delegate an SVG drag to an existing action. The original drawing remains live
// during the gesture; the model is only committed after a completed detent.
function bindMachinePart(svg,selector,{kind='linear',center=[0,0],step=24,preview,commit,tap}){
 if(!svg||typeof svg.setPointerCapture!=='function')return;
 let active=null;
 const pos=e=>{const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const m=svg.getScreenCTM();return m?p.matrixTransform(m.inverse()):p;};
 svg.addEventListener('pointerdown',e=>{const part=e.target.closest(selector);if(!part||!e.isPrimary||e.button!==0||active)return;const p=pos(e);active={id:e.pointerId,p,part,last:Math.atan2(p.y-center[1],p.x-center[0]),total:0,value:0};svg.setPointerCapture(e.pointerId);e.preventDefault();});
 svg.addEventListener('pointermove',e=>{if(active?.id!==e.pointerId)return;const p=pos(e);let v;if(kind==='rotate'){const a=Math.atan2(p.y-center[1],p.x-center[0]);let d=a-active.last;while(d>Math.PI)d-=2*Math.PI;while(d< -Math.PI)d+=2*Math.PI;active.total+=d*180/Math.PI;active.last=a;v=active.total;}else v=kind==='vertical'?p.y-active.p.y:p.x-active.p.x;active.value=v;preview?.(active.part,v);});
 const end=(e,cancel)=>{if(active?.id!==e.pointerId)return;const a=active;active=null;preview?.(a.part,0);if(cancel)return;if(Math.abs(a.value)>=step*.55)commit(a.part,Math.sign(a.value));else if(Math.abs(a.value)<4)tap?.(a.part);};
 svg.addEventListener('pointerup',e=>end(e,false));svg.addEventListener('pointercancel',e=>end(e,true));svg.addEventListener('lostpointercapture',e=>end(e,true));
}

// Existing validation handlers remain the single source of truth. Apply after
// the detail renderer has installed its click handlers.
function bindDetailMechanicalControls(root){
 if(!root?.querySelectorAll)return;
 const leverIds=['ctClamp','ctSight','ctBearingVerify','ctShutter','mazeLatch','draftVerify','prodVerify','escapeVerify','houseCertify','pressLever','engageGenerator','applyTraction','tramLine','tramGate','tramBrake','galleryHandle','rearOpen','timerBolt','clockCabinet','isolateShort','routeLatch'];
 for(const id of leverIds){const n=root.querySelector('#'+id);if(n?.onclick&&!n.classList.contains('tactile-stroke')){bindMechanicalStroke(n,{direction:1,travel:()=>28});if(ctMountedLeverIds.has(id))mountPhysicalLever(n);}}
 for(const n of root.querySelectorAll('[data-dispatch]'))if(n.onclick&&!n.classList.contains('tactile-stroke'))bindMechanicalStroke(n,{direction:1,travel:()=>28});
 for(const [id,dir] of [['galleryLeft',-1],['galleryRight',1]]){const n=root.querySelector('#'+id);if(n?.onclick&&!n.classList.contains('tactile-stroke'))bindMechanicalStroke(n,{axis:'x',direction:dir,travel:()=>24});}
}
function bindTicketDrags(root){
 if(!root?.querySelectorAll)return;
 for(const slip of root.querySelectorAll('[data-ticket-drag]')){
  const target=root.querySelector('#'+slip.dataset.ticketDrag);if(!target||target.disabled)continue;
  bindTactileDrag(slip,{activate:()=>target.click(),preview:(_,dx,dy)=>{slip.style.transform='translate('+dx+'px,'+dy+'px)';},clear:()=>slip.style.removeProperty('transform'),drop:e=>{const r=target.getBoundingClientRect();if(e.clientX>=r.left-12&&e.clientX<=r.right+12&&e.clientY>=r.top-12&&e.clientY<=r.bottom+12)target.click();}});
 }
}

// Photo-mounted actuator: preserve the original named validation control (including
// all keyboard/focus and test hooks), but expose a moving full-size hardware grip.
const ctMountedLeverIds=new Set(['ctClamp','ctSight','ctBearingVerify','ctShutter','mazeLatch','draftVerify','prodVerify','escapeVerify']);
function mountPhysicalLever(n){
 if(!n?.ownerDocument||n.closest('.mounted-actuator'))return;
 const doc=n.ownerDocument, mount=doc.createElement('div'),grip=doc.createElement('button');
 mount.className='mounted-actuator';mount.dataset.actuator=n.id;
 n.parentNode.insertBefore(mount,n);mount.append(grip,n);
 grip.type='button';grip.className='photo-actuator-grip';
 grip.innerHTML='<span class="actuator-slot" aria-hidden="true"></span><img class="actuator-arm" src="assets/apparatus/industrial-lever.webp" alt="" draggable="false"><span class="actuator-pivot" aria-hidden="true"></span>';
 const stationGrip=["surveyActivate","actionRun","labRelease","benchRun","runRoof","checkRoofRange","apexRun414"].includes(n.id);
 let pending=false,engaged=false,serial=0;
 const blocked=()=>n.disabled||n.hidden||Boolean(n.closest("fieldset[disabled]"))||Boolean(stationGrip&&n.closest('#gameWorkspace[hidden]'));
 const sync=()=>{grip.disabled=blocked();grip.setAttribute('aria-label',n.getAttribute?.('aria-label')||n.textContent.trim()||'Operate mechanism');mount.dataset.seated=String(stationGrip?engaged&&blocked():n.disabled);};
 const operate=()=>{
  if(pending||grip.disabled||blocked())return;
  if(!stationGrip){n.click();sync();return;}
  // Stroke first, then dispatch exactly one original validation action.
  const ticket=++serial;pending=true;engaged=true;mount.dataset.actuating='true';grip.setAttribute('aria-busy','true');
  const dialog=n.closest('dialog');
  const cancel=()=>{if(ticket!==serial)return;++serial;pending=false;engaged=false;mount.dataset.actuating='false';grip.setAttribute('aria-busy','false');sync();};
  const close=()=>cancel();
  dialog?.addEventListener('close',close,{once:true});
  setTimeout(()=>{
   dialog?.removeEventListener('close',close);
   if(ticket!==serial)return;
   if(!pending||n.isConnected===false||(dialog&&!dialog.open)||blocked()){cancel();return;}
   try{n.click();}finally{
    pending=false;mount.dataset.actuating='false';grip.setAttribute('aria-busy','false');sync();
   }
  },180);
 };
 bindMechanicalStroke(grip,{direction:1,travel:()=>Math.max(24,grip.getBoundingClientRect().height*.68),
  preview:stationGrip?v=>{if(!pending&&!blocked())grip.style.setProperty('--mechanical-travel',v);}:undefined,
  activate:operate,commit:operate});
 n.classList.add('actuator-alternative');if(stationGrip){n.tabIndex=-1;n.setAttribute("aria-hidden","true");mount.classList.add("station-grip-only");}sync();
 // Keep the physical indicator in sync if the underlying named action changes later.
 if(typeof MutationObserver==='function'){const observer=new MutationObserver(sync);observer.observe(n,{attributes:true,attributeFilter:['disabled','hidden'],childList:true,characterData:true,subtree:true});const field=n.closest("fieldset");if(field)observer.observe(field,{attributes:true,attributeFilter:["disabled"]});}
}
