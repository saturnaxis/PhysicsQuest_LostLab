'use strict';
function gearArtwork(teeth, pitch, className, phase = 0) {
    const outline = Array.from({ length: teeth }, (_, tooth) =>
        [[0, -2.8], [.22, 2], [.64, 2], [.85, -2.8]].map(([offset, depth]) => {
            const angle = (tooth + offset) * 2 * Math.PI / teeth;
            const radius = pitch + depth;
            return [Math.cos(angle) * radius, Math.sin(angle) * radius].map(value => value.toFixed(2)).join(' ');
        })).flat().join('L');
    return `<g transform="rotate(${phase})"><g class="${className}">
      <path d="M${outline}Z" fill="#bb914e" stroke="#49331e" stroke-width=".8"/>
      <circle r="${pitch - 4}" fill="#d5ae67" stroke="#7d582c"/>
      <circle r="${pitch - 7}" fill="#8c622f" stroke="#f0cc83"/>
      ${[0, 120, 240].map(angle => `<circle cy="${-pitch * .52}" r="${pitch * .14}" transform="rotate(${angle})" fill="#322920" stroke="#6d4d2d"/>`).join('')}
      <circle r="${pitch * .24}" fill="#c9a266" stroke="#614629"/>
      <path d="M-3 -2h2v-2h2v2h2v5h-6Z" fill="#322920"/>
    </g></g>`;
}
function driveGear() {
    return `<svg class="drive-gear" viewBox="-24 -24 48 48">${gearArtwork(24, 20, 'gear-rotor')}</svg>`;
}
function timerGearTrain() {
    return `<svg viewBox="0 0 126 57">
      <rect x="4" y="5" width="118" height="48" rx="5" fill="#383e34" stroke="#a98f62" stroke-width="1.8"/>
      <path d="M13 13H113M13 46H113" stroke="#8c7954" stroke-width="2"/>
      <path class="divider-pulse" d="M9 9H92v14" fill="none" stroke="#ffe09a" stroke-width="2"/>
      <g transform="translate(27 32)">${gearArtwork(24, 20, 'gear-rotor gear-large')}</g>
      <g transform="translate(59.6 25)">${gearArtwork(16, 20 * 16 / 24, 'gear-rotor gear-small', 6)}</g>
      <g transform="translate(92.2 32)">${gearArtwork(24, 20, 'gear-rotor gear-large', 6)}</g>
    </svg>`;
}
function knobArtwork() {
    return `<svg viewBox="0 0 52 52" aria-hidden="true">
      <circle cx="26" cy="26" r="24" fill="#644825" stroke="#d6b47b"/>
      <g class="knob-rotor">
        ${Array.from({ length: 24 }, (_, i) => `<path d="M26 4v5" stroke="#edcd92" stroke-width="1.5" transform="rotate(${i * 15} 26 26)"/>`).join('')}
        <circle cx="26" cy="26" r="17.5" fill="#b79053" stroke="#382919" stroke-width="2"/>
        <circle cx="26" cy="26" r="14" fill="#936b36" stroke="#dbb980"/>
        <path d="M26 11v9" stroke="#fff3ce" stroke-width="3" stroke-linecap="round"/>
      </g>
    </svg>`;
}
const couplingArtwork = `<svg class="coupling-head" viewBox="0 0 32 32">
  <path d="M8 2h16l8 14-8 14H8L0 16Z" fill="#a4b2b6" stroke="#343e42" stroke-width="2"/>
  <path d="m10 6 12 0 6 10-6 10H10L4 16Z" fill="#77878b" stroke="#d9e2df"/>
  <path d="M7 6h18M7 26h18" stroke="#f0dfab" stroke-width="1.3"/>
  <path d="M17 11h-2v3h-3v5h8v-5h-3Z" fill="#273032"/>
</svg><svg class="coupling-tool" viewBox="0 0 46 85">
  <path d="M5 6 11 2v14l12 7 12-7V2l6 4c8 12 3 27-12 33l-1 39a5 5 0 0 1-10 0l-1-39C2 33-3 18 5 6Z" fill="#929fa5" stroke="#283238" stroke-width="2"/>
  <path d="M8 19q4 11 14 14l1 44M37 20q-3 7-9 10" fill="none" stroke="#e5eceb" stroke-width="2" stroke-linecap="round"/>
</svg>`;

function caliperArtwork(reading) {
    return `<figure class="caliper-inset">
      <svg viewBox="0 0 540 170" aria-hidden="true">
        <defs><linearGradient id="caliper-steel" x2="0" y2="1"><stop stop-color="#556261"/><stop offset=".4" stop-color="#e4e5cd"/><stop offset="1" stop-color="#818575"/></linearGradient></defs>
        <path d="M30 22h465l16 120H19z" fill="#382b22" stroke="#9f7e54"/>
        <path d="M58 58H496V87H58zM58 58h22v54l16 19H77l-19-17z" fill="url(#caliper-steel)" stroke="#313732"/>
        <path d="M137 56h104v45h-78v15l-18 15h-16l14-21v-9h-6z" fill="url(#caliper-steel)" stroke="#313732"/>
        <path d="M97 105h29v38H97z" fill="#596569" stroke="#9aa7a3"/>
        <ellipse cx="111.5" cy="105" rx="14.5" ry="5" fill="#a9b4ad"/>
        ${Array.from({length:33}, (_, i) => `<path d="M${249+i*7} 59v${i%5===0 ? 15 : 8}" stroke="#343d36"/>`).join('')}
        ${Array.from({length:11}, (_, i) => `<path d="M${155+i*7} 98v-${i%5===0 ? 13 : 7}" stroke="#343d36"/>`).join('')}
        <path d="M155 85l-3 5h6z" fill="#8b3e28"/><path d="M74 111l9 5m45-1 8-5" stroke="#cab481"/>
        <path d="M251 116h52m-26 0v9" stroke="#d8b97f" fill="none"/>
        <text x="311" y="121" fill="#f1dfb6" font-size="13">VERNIER · 0.01 mm</text>
      </svg><figcaption>Reference shaft · <strong>${reading} mm</strong></figcaption>
    </figure>`;
}

function clockEscapement() {
    return `<svg viewBox="0 0 400 170" aria-hidden="true">
      <rect x="17" y="12" width="366" height="145" rx="9" fill="#201b16" stroke="#a78658" stroke-width="5"/>
      <path d="M38 32h324v105H38z" fill="#302923" stroke="#6d5439"/>
      <path d="M65 72h267v19H65z" fill="#a2acaa" stroke="#3e4643"/>
      <g transform="translate(112 82)">${gearArtwork(24, 28, 'clock-wheel')}</g>
      <g class="clock-anchor"><path d="M87 48q24-28 53 0l-8 11-4-13q-15-10-30 2l-3 12z" fill="#c6a65f" stroke="#765630"/><circle cx="113" cy="33" r="4" fill="#e9ca87"/></g>
      <g class="clock-retainer"><rect x="236" y="65" width="23" height="33" rx="4" fill="#b08547" stroke="#efcd83"/><ellipse cx="259" cy="81.5" rx="6" ry="16" fill="#987042" stroke="#e0bc74"/></g>
      <path d="M163 91v24h119V91" fill="none" stroke="#937249" stroke-width="5"/>
      <circle cx="42" cy="36" r="4" fill="#cab07b"/><circle cx="358" cy="36" r="4" fill="#cab07b"/>
      <circle cx="42" cy="131" r="4" fill="#cab07b"/><circle cx="358" cy="131" r="4" fill="#cab07b"/>
      <path d="M272 48h52v19h-52z" fill="#292822" stroke="#82724e"/><circle class="clock-jewel" cx="298" cy="57" r="5" fill="#665641"/>
    </svg>`;
}

function pendulumStand() {
    return `<svg viewBox="0 0 420 170" preserveAspectRatio="none" aria-hidden="true">
      <path d="M60 144h300l19 15H41z" fill="#503724" stroke="#b3925d"/>
      <path d="M113 145V28h194v117M113 33h194" fill="none" stroke="#a88956" stroke-width="9"/>
      <path d="M210 28v123" stroke="#759083" stroke-dasharray="4 4"/>
      <path d="M157 130A69 69 0 0 0 263 130" fill="none" stroke="#ead4a1"/>
      <path d="M210 149v-12m-46 0 5-7m82 0 5 7" stroke="#e6c983" stroke-width="2"/>
      <path d="M282 43v84m-5-84h10m-10 84h10" stroke="#d1bb85"/>
      <text x="291" y="89" fill="#e7d3a4" font-size="15">L</text>
      <circle cx="210" cy="27" r="9" fill="#caab6b" stroke="#44351e" stroke-width="2"/>
    </svg>`;
}

let inventoryArtSerial=0;
function inventoryArtwork(icon) {
    const serial=++inventoryArtSerial;
    if(icon==='tool') return serviceKeyArtwork('satchel');
    if(icon==='collar') return `<svg viewBox="0 0 100 80"><defs><linearGradient id="satchel-brass-${serial}" x2="0" y2="1"><stop stop-color="#755020"/><stop offset=".35" stop-color="#efcb83"/><stop offset=".6" stop-color="#a77e42"/><stop offset="1" stop-color="#5a391b"/></linearGradient></defs><path d="M28 14H65V66H28Z" fill="url(#satchel-brass-${serial})" stroke="#5a3d24"/><ellipse cx="28" cy="40" rx="16" ry="26" fill="#95713d" stroke="#d8ac65"/><ellipse cx="65" cy="40" rx="19" ry="26" fill="url(#satchel-brass-${serial})" stroke="#ead2a1"/><ellipse cx="65" cy="40" rx="11" ry="17" fill="#211b14" stroke="#6e502f"/></svg>`;
    if(icon==='loupe')return `<svg viewBox="0 0 100 80"><circle cx="39" cy="30" r="24" fill="#819b94" fill-opacity=".65" stroke="#d4b47c" stroke-width="7"/><circle cx="39" cy="30" r="27" fill="none" stroke="#72512d" stroke-width="2"/><path d="M56 49L78 72" stroke="#76532c" stroke-width="13" stroke-linecap="round"/><path d="M56 49L78 72" stroke="#c69d5f" stroke-width="7" stroke-linecap="round"/><path d="M27 19q8-9 18-6" stroke="#e8e9db" stroke-width="3" fill="none"/></svg>`;
    return `<svg viewBox="0 0 100 80"><path d="M26 5H76V73L70 69L64 73L58 69L52 73L46 69L40 73L34 69L26 73Z" fill="#e9d9b5" stroke="#9f875c"/>${[16,23,30,42,49,56].map(y=>`<path d="M33 ${y}H68" stroke="#817664" stroke-width="1"/>`).join('')}${icon==='seal'?'<circle cx="63" cy="59" r="11" fill="#9c5640" stroke="#d5a879" stroke-width="2"/><circle cx="63" cy="59" r="7" fill="none" stroke="#d5a879"/>':''}</svg>`;
}
