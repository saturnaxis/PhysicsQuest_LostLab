'use strict';
const loupeMarks = {
    'communications':{x:72,y:68,title:'Relay slip · carbon impression',text:'A faint carbon impression reads RECEIVED, not APPROVED. The acknowledgment establishes receipt of a message, not agreement with its contents.'},
    portal: {x:54, y:96, title:'Portal bezel · faint inscription',
        text:'The inscription reads “III CORES · III STATIONS EAST”. It suggests an eastward trail, but names no destination and does not establish who removed the cores.'},
    survey: {x:73, y:37, title:'Survey chart · datum hairline',
        text:'A hairline extends the window-sill witness mark through the launcher datum. The surveyor used the same origin for both positions.'},
    caliper: {x:29, y:58, title:'Caliper · witness scratches',
        text:'Two matching scratches span the fixed jaw and the beam. They let the fitter check that the jaw has returned to its reference position.'},
    timer: {x:72, y:57, title:'Timing wheel · service tick',
        text:'A fine service tick crosses the rim and hub. A technician could use it to spot a wheel that had shifted on its shaft.'},
    'ct-datum':{x:67,y:50,title:'Datum plate · witness ticks',text:'Two fine witness ticks cross the fixed reference ring at the east fiducial. Use a single reference direction; positive rotation is counterclockwise.'},
    'ct-bearing':{x:63,y:75,title:'Bearing plate · level index',text:'The fine index marks the level sight line. Plan bearing is measured in the horizontal plane; elevation is a separate vertical reference.'},
    'ct-amended':{x:32.4,y:27.1,title:'Amended trace · registration witness',text:'The registration imprint lies beneath the revised ink line. It records a revision at the common datum, but does not establish why it was made.'},
    'ct-products':{x:73,y:87,title:'Ordered arm plate · engraved order',text:'The small order mark reads R then H. Reversing the two arms reverses the normal, while the area magnitude stays the same.'},
    'ct-vault':{x:83,y:65,title:'Survey copy jacket · filing impression',text:'A faint copy-jacket impression identifies the retained copy. It does not establish who caused the accident.'}
};
let loupeEnabled = false;
let loupeCleanup;
let loupeContextCleanup;
function loupePoint(event, box, offset = 0) {
    const clamp = n => Math.max(0, Math.min(100, n));
    return [clamp(100 * (event.clientX - box.left) / Math.max(1, box.width)),
        clamp(100 * (event.clientY - box.top - offset) / Math.max(1, box.height))];
}
function mountLoupeContext(frame) {
    const dialog = frame.closest('dialog');
    const head = dialog.querySelector('.dialog-head') || dialog;
    const tools = document.createElement('div'); tools.className = 'loupe-context';
    const button = document.createElement('button'); button.type = 'button'; button.className = 'secondary';
    button.textContent = loupeEnabled ? 'Put away loupe' : 'Brass loupe';
    button.setAttribute('aria-pressed', String(loupeEnabled));
    const hint = document.createElement('small'); hint.textContent = loupeEnabled ? 'Drag or tap the surface to examine fine markings.' : 'Examine fine details with the brass loupe.';
    tools.append(button, hint); head.after(tools);
    button.onclick = () => { setLoupe(!loupeEnabled); dialog.querySelector('.loupe-context button')?.focus(); };
    const close = () => setLoupe(loupeEnabled);
    dialog.addEventListener('close', close, {once:true});
    loupeContextCleanup = () => { tools.remove(); dialog.removeEventListener('close', close); };
}
function loupeFrame(id) {
    const {x, y} = loupeMarks[id];
    if(id !== 'survey') throw Error('Instrument loupe must use live artwork');
    const drawing = '<path d="M9 38H92M15 42V6M19 33L81 11M30 7V40M45 7V40M60 7V40M75 7V40"/><path d="m74 11 7 0-4 5"/>';
    return `<div class="loupe-apparatus" data-loupe="${id}">
      <svg viewBox="0 0 100 46" preserveAspectRatio="none" aria-hidden="true">
        ${drawing}
      </svg>
      <div class="loupe-reveal" aria-hidden="true"><span style="left:${x}%;top:${y}%">✛</span></div>
      <i class="loupe-ring" aria-hidden="true"></i>
    </div><p class="loupe-reading" role="status"></p>`;
}
function setLoupe(enabled) {
    loupeEnabled = enabled;
    $('loupeButton').setAttribute('aria-pressed', String(enabled));
    $('loupeButton').textContent = enabled ? 'Put away brass loupe (L)' : 'Take out brass loupe (L)';
    const frame = document.querySelector('dialog:modal [data-loupe]:not([inert] *)');
    loupeCleanup?.();
    loupeCleanup = undefined;
    loupeContextCleanup?.(); loupeContextCleanup = undefined;
    $('satchelButton').textContent = enabled ? 'Field Satchel · Loupe out' : 'Field Satchel';
    if (frame && !frame.closest('[data-open="false"], [hidden]')) {
        mountLoupeContext(frame);
        if (enabled) activateLoupe(frame);
    }
}
function activateLoupe(frame) {
    const mark = loupeMarks[frame.dataset.loupe];
    const dialog = frame.closest('dialog');
    const reading = frame.nextElementSibling;
    const integrated = frame.classList.contains('integrated-loupe');
    const portal = frame.dataset.loupe === 'portal';
    const towerMark = frame.dataset.loupe.startsWith('ct-');
    let accessibleRead;
    const source = integrated ? frame.querySelector(':scope > svg') : null;
    let lens, surface, observer;
    if (source) {
        lens = document.createElement('div'); lens.className = 'loupe-reveal integrated-reveal'; lens.setAttribute('aria-hidden','true');
        surface = document.createElement('div'); surface.className = 'loupe-magnified'; lens.append(surface);
        const ring = document.createElement('i'); ring.className = 'loupe-ring integrated-ring'; ring.setAttribute('aria-hidden','true');
        frame.append(lens,ring);
        const sync = () => {
            const copy = source.cloneNode(true);
            // Clone only the current drawing, never duplicate interactive IDs or controls.
            copy.removeAttribute('id'); copy.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));
            copy.querySelectorAll('[tabindex]').forEach(n=>n.removeAttribute('tabindex'));
            copy.setAttribute('aria-hidden','true');
            // The tiny witness mark is a live vector over the actual instrument, visible only in the lens.
            const witness = document.createElementNS('http://www.w3.org/2000/svg','path');
            const box = source.viewBox.baseVal, px=box.x+box.width*mark.x/100, py=box.y+box.height*mark.y/100;
            witness.setAttribute('d', frame.dataset.loupe==='caliper' ? `M${px-3} ${py-4}l7 5m-7 0 7 5` : `M${px-5} ${py+4}l10 -8`);
            witness.setAttribute('stroke','#e9d4a3'); witness.setAttribute('stroke-width','1.3'); witness.setAttribute('fill','none');if(!towerMark)copy.append(witness);
            surface.replaceChildren(copy);
            const a=source.getBoundingClientRect(), b=frame.getBoundingClientRect();
            Object.assign(copy.style,{position:'absolute',left:(a.left-b.left-frame.clientLeft)+'px',top:(a.top-b.top-frame.clientTop)+'px',width:a.width+'px',height:a.height+'px',maxWidth:'none',margin:'0',border:'0'});
        };
        sync(); observer = new MutationObserver(sync); observer.observe(source,{attributes:true,subtree:true,childList:true});
        // Keep the lens registered when a responsive layout changes size.
        surface._sync = sync;
    }
    if (portal) {
        lens = document.createElement('div'); lens.className = 'loupe-reveal integrated-reveal'; lens.setAttribute('aria-hidden','true');
        surface = document.createElement('div'); surface.className = 'loupe-magnified portal-magnified';
        const inscription = document.createElement('span'); inscription.className='portal-engraving'; inscription.textContent='III CORES · III STATIONS EAST';
        inscription.style.left=mark.x+'%'; inscription.style.top=mark.y+'%'; surface.append(inscription); lens.append(surface);
        const ring=document.createElement('i'); ring.className='loupe-ring integrated-ring'; ring.setAttribute('aria-hidden','true'); frame.append(lens,ring);
    }
    const events = new AbortController();
    const options = {signal:events.signal};
    let x = 50, y = 50, dwell, scanned = false, discovered = false;
    const stopDwell = () => {clearTimeout(dwell); dwell = undefined;};
    const available = () => frame.isConnected && dialog.open && !frame.closest('[inert]');
    function reveal(){
        if(discovered || !available())return;
        discovered=true;reading.textContent=mark.text;
        const id='loupe-'+frame.dataset.loupe;
        if(towerMark){
            if(Cartography.canRecordLoupe(ctState,id)){ctState.clues[id]=true;ctLog('Observation',mark.title,mark.text);}
        }else if (portal) saveHallEvidence('loupe-portal', mark.title, mark.text);
        else if (frame.dataset.loupe === 'survey') record(id,mark.title,mark.text);
        else if (frame.dataset.loupe === 'communications') record(id,mark.title,mark.text);
        else if(houseState&&!houseState.clues[id]){houseState.clues[id]=true;houseLog('Observation',mark.title,mark.text);}
    }
    function paint() {
        frame.style.setProperty('--loupe-x', x + '%');
        frame.style.setProperty('--loupe-y', y + '%');
        if (surface) {surface.style.transformOrigin=`${x}% ${y}%`;}
        const inside = () => {
            if (!scanned || !available()) return false;
            const box=frame.getBoundingClientRect(), art=source?.getBoundingClientRect();
            const mx=art ? art.left-box.left-frame.clientLeft+art.width*mark.x/100 : frame.clientWidth*mark.x/100;
            const my=art ? art.top-box.top-frame.clientTop+art.height*mark.y/100 : frame.clientHeight*mark.y/100;
            const radius=integrated ? frame.querySelector('.integrated-ring').offsetWidth/2 : 72;
            return Math.hypot(x*frame.clientWidth/100-mx,y*frame.clientHeight/100-my)<=radius;
        };
        if (!inside()) stopDwell();
        else if (!discovered && dwell === undefined) {
            dwell = setTimeout(() => {
                dwell = undefined;
                if (!inside()) return;
                reveal();
            }, towerMark?0:400);
        }
    }
    let touch = null;
    function move(event, offset = 0) {
        scanned = true;
        [x,y] = loupePoint(event, frame.getBoundingClientRect(), offset);
        paint();
    }
    frame.classList.add('loupe-active');
    if(mark && reading){
      accessibleRead=document.createElement('button');accessibleRead.type='button';accessibleRead.className='secondary loupe-read-mark';accessibleRead.textContent='Examine fine marking with loupe';
      reading.after(accessibleRead);accessibleRead.addEventListener('click',()=>{
          if(!available())return;
          const box=frame.getBoundingClientRect(), art=source?.getBoundingClientRect();
          x=art?100*(art.left-box.left-frame.clientLeft+art.width*mark.x/100)/Math.max(1,frame.clientWidth):mark.x;
          y=art?100*(art.top-box.top-frame.clientTop+art.height*mark.y/100)/Math.max(1,frame.clientHeight):mark.y;
          scanned=true;paint();stopDwell();reveal();
      },{signal:events.signal});
    }
    const oldTab=frame.getAttribute('tabindex'), oldLabel=frame.getAttribute('aria-label');
    frame.tabIndex = 0;
    frame.setAttribute('aria-label', 'Brass loupe. Use arrow keys to scan the faint marks.');
    frame.addEventListener('pointermove', event => {
        if (event.pointerType === 'mouse') move(event);
        else if (touch?.id === event.pointerId) {
            touch.moved ||= Math.hypot(event.clientX-touch.x,event.clientY-touch.y)>8;
            move(event, touch.moved ? 42 : 0);
        }
    }, options);
    frame.addEventListener('pointerdown', event => {
        if (event.target.closest('button,input,a')) return;
        if (event.pointerType !== 'mouse') {
            if (touch) return;
            touch = {id:event.pointerId,x:event.clientX,y:event.clientY,moved:false};
            frame.setPointerCapture(event.pointerId);
        }
        move(event);
    }, options);
    frame.addEventListener('pointerleave', () => {if (!touch) stopDwell();}, options);
    frame.addEventListener('pointercancel', () => {touch=null;stopDwell();}, options);
    frame.addEventListener('pointerup', event => {
        if (touch?.id !== event.pointerId) return;
        // A tap examines the exact selected point; a drag leaves the lens above the finger.
        if (!touch.moved) move(event);
        touch=null;
    }, options);
    frame.addEventListener('keydown', event => {
        const delta = {ArrowLeft:[-6,0], ArrowRight:[6,0], ArrowUp:[0,-6], ArrowDown:[0,6]}[event.key];
        if (!delta) return;
        event.preventDefault();
        scanned = true;
        x = Math.max(0, Math.min(100, x + delta[0]));
        y = Math.max(0, Math.min(100, y + delta[1]));
        paint();
    }, options);
    const resize = new ResizeObserver(()=>{surface?._sync?.();paint();});
    resize.observe(frame);
    loupeCleanup = () => {
        stopDwell();
        events.abort();
        resize.disconnect();
        frame.classList.remove('loupe-active');
        observer?.disconnect(); accessibleRead?.remove(); lens?.remove(); frame.querySelector('.integrated-ring')?.remove();
        if(oldTab===null) frame.removeAttribute('tabindex'); else frame.setAttribute('tabindex',oldTab);
        if(oldLabel===null) frame.removeAttribute('aria-label'); else frame.setAttribute('aria-label',oldLabel);
    };
}
$('loupeButton').onclick = () => {
    setLoupe(!loupeEnabled);
    satchel.close();
};
document.addEventListener('keydown', event => {
    if (event.key.toLowerCase() !== 'l' || event.repeat || event.altKey || event.metaKey || event.ctrlKey ||
        event.target.closest?.('input, textarea, select, [contenteditable]') || !titleScreen.hidden) return;
    const modal = document.querySelector('dialog:modal');
    if (modal && modal !== satchel && !modal.querySelector('[data-loupe]')) return;
    event.preventDefault();
    const lensHadFocus = event.target.matches?.('.loupe-active');
    setLoupe(!loupeEnabled);
    if (loupeEnabled) modal?.querySelector('.loupe-active')?.focus();
    else if (lensHadFocus) modal?.querySelector('[autofocus]')?.focus();
});
