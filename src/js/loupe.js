'use strict';
const loupeMarks = {
    survey: {x:73, y:37, title:'Survey chart · datum hairline',
        text:'A hairline extends the window-sill witness mark through the launcher datum. The surveyor used the same origin for both positions.'},
    caliper: {x:29, y:58, title:'Caliper · witness scratches',
        text:'Two matching scratches span the fixed jaw and the beam. They let the fitter check that the jaw has returned to its reference position.'},
    timer: {x:72, y:57, title:'Timing wheel · service tick',
        text:'A fine service tick crosses the rim and hub. A technician could use it to spot a wheel that had shifted on its shaft.'}
};
let loupeEnabled = false;
let loupeCleanup;
function loupeFrame(id) {
    const {x, y} = loupeMarks[id];
    const drawing = {
        survey:'<path d="M9 38H92M15 42V6M19 33L81 11M30 7V40M45 7V40M60 7V40M75 7V40"/><path d="m74 11 7 0-4 5"/>',
        caliper:'<path d="M14 32V13h7v9h66v6H34v9h-6V22H21v10z"/><path d="M39 22v3m8-3v3m8-3v3m8-3v3m8-3v3m8-3v3"/>',
        timer:'<g transform="translate(56 23) scale(1 .87)"><circle r="18"/><circle r="14"/><circle r="6"/><path d="M0 -14v8m14 0H6m-6 6v8m-14-8h8m-4-10 6 6m14 14-6-6m6-14-6 6m-14 14 6-6"/></g>'
    }[id];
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
    if (enabled && frame) activateLoupe(frame);
}
function activateLoupe(frame) {
    const mark = loupeMarks[frame.dataset.loupe];
    const dialog = frame.closest('dialog');
    const reading = frame.nextElementSibling;
    const events = new AbortController();
    const options = {signal:events.signal};
    let x = 50, y = 50, dwell, scanned = false, discovered = false;
    const stopDwell = () => {clearTimeout(dwell); dwell = undefined;};
    const available = () => frame.isConnected && dialog.open && !frame.closest('[inert]');
    function paint() {
        frame.style.setProperty('--loupe-x', x + '%');
        frame.style.setProperty('--loupe-y', y + '%');
        const inside = () => scanned && available() &&
            Math.hypot((x - mark.x) * frame.clientWidth / 100, (y - mark.y) * frame.clientHeight / 100) <= 72;
        if (!inside()) stopDwell();
        else if (!discovered && dwell === undefined) {
            dwell = setTimeout(() => {
                dwell = undefined;
                if (!inside()) return;
                discovered = true;
                reading.textContent = mark.text;
                const id = 'loupe-' + frame.dataset.loupe;
                if (!houseState) record(id, mark.title, mark.text);
                else if (!houseState.clues[id]) {
                    houseState.clues[id] = true;
                    houseLog('Observation', mark.title, mark.text);
                }
            }, 400);
        }
    }
    function move(event) {
        scanned = true;
        const box = frame.getBoundingClientRect();
        x = Math.max(0, Math.min(100, 100 * (event.clientX - box.left) / box.width));
        y = Math.max(0, Math.min(100, 100 * (event.clientY - box.top) / box.height));
        paint();
    }
    frame.classList.add('loupe-active');
    frame.tabIndex = 0;
    frame.setAttribute('aria-label', 'Brass loupe. Use arrow keys to scan the faint marks.');
    frame.addEventListener('pointermove', move, options);
    frame.addEventListener('pointerdown', event => {
        if (event.pointerType !== 'mouse') frame.setPointerCapture(event.pointerId);
        move(event);
    }, options);
    frame.addEventListener('pointerleave', stopDwell, options);
    frame.addEventListener('pointercancel', stopDwell, options);
    frame.addEventListener('keydown', event => {
        const delta = {ArrowLeft:[-6,0], ArrowRight:[6,0], ArrowUp:[0,-6], ArrowDown:[0,6]}[event.key];
        if (!delta) return;
        event.preventDefault();
        scanned = true;
        x = Math.max(0, Math.min(100, x + delta[0]));
        y = Math.max(0, Math.min(100, y + delta[1]));
        paint();
    }, options);
    const resize = new ResizeObserver(paint);
    resize.observe(frame);
    dialog.addEventListener('close', () => setLoupe(loupeEnabled), options);
    loupeCleanup = () => {
        stopDwell();
        events.abort();
        resize.disconnect();
        frame.classList.remove('loupe-active');
        frame.removeAttribute('tabindex');
        frame.removeAttribute('aria-label');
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
