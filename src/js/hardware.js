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
// Photographic gears rotate in their own local coordinates. The live pulse
// register, not the illustrative tooth count, defines the divider ratio.
function photographicGear(size, small, className, phase = 0) {
    const asset = small ? 'assets/apparatus/clock-gear-small.webp' : 'assets/apparatus/clock-gear-large.webp';
    return `<g transform="rotate(${phase})"><g class="${className}"><image href="${asset}" x="${-size/2}" y="${-size/2}" width="${size}" height="${size}"/></g></g>`;
}
function timerGearTrain() {
    return `<svg viewBox="0 0 360 150" aria-hidden="true" class="photo-clockwork">
      <image href="assets/apparatus/clock-panel.webp" width="360" height="150" preserveAspectRatio="none"/>
      <rect x="9" y="9" width="342" height="132" rx="4" fill="#1c1b17" fill-opacity=".66" stroke="#9b8158" stroke-width="2"/>
      <image href="assets/apparatus/steel-shaft.webp" x="46" y="67" width="250" height="16" preserveAspectRatio="none"/>
      <g transform="translate(78 75)">${photographicGear(120,false,'gear-rotor gear-large')}</g>
      <g transform="translate(171 75)">${photographicGear(80,true,'gear-rotor gear-small',6)}</g>
      <g transform="translate(264 75)">${photographicGear(120,false,'gear-rotor gear-large',6)}</g>
    </svg>`;
}
function knobArtwork() {
    return `<svg viewBox="0 0 52 52" aria-hidden="true"><g class="knob-rotor"><image href="assets/apparatus/clock-knob.webp" x="1" y="1" width="50" height="50"/></g></svg>`;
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

function clockEscapement() {
    return `<svg viewBox="0 0 360 440" aria-hidden="true" class="photo-clockwork clock-interior">
      <image href="assets/apparatus/clock-panel.webp" width="360" height="440" preserveAspectRatio="none"/>
      <rect x="12" y="12" width="336" height="416" rx="4" fill="#160f09" fill-opacity=".48" stroke="#a78450" stroke-width="3"/>
      <g transform="translate(108 65)"><g class="clock-pendulum-rotor"><image href="assets/apparatus/clock-pendulum-rod.webp" x="-10" y="-4" width="20" height="279" preserveAspectRatio="none"/><image href="assets/apparatus/clock-pendulum-bob.webp" x="-40" y="266" width="80" height="93"/></g></g>
      <image href="assets/apparatus/steel-shaft.webp" x="77" y="137" width="164" height="14" preserveAspectRatio="none"/>
      <image href="assets/apparatus/steel-shaft.webp" x="211" y="138" width="91" height="17" transform="rotate(90 211 146.5)" preserveAspectRatio="none"/>
      <g transform="translate(108 144)">${photographicGear(132,false,'clock-wheel')}</g>
      <g transform="translate(211 144)">${photographicGear(88,true,'clock-wheel-small',6)}</g>
      <g transform="translate(108 65)"><g class="clock-anchor"><image href="assets/apparatus/clock-anchor.webp" x="-43" y="-12" width="86" height="68"/></g></g>
      <image href="assets/apparatus/steel-shaft.webp" x="155" y="226" width="165" height="23" preserveAspectRatio="none"/>
      <image href="assets/apparatus/bench-bearing.webp" x="139" y="203" width="58" height="75" preserveAspectRatio="none"/>
      <image href="assets/apparatus/bench-bearing.webp" x="197" y="203" width="58" height="75" preserveAspectRatio="none"/>
      <g class="clock-retainer"><image class="clock-collar-approach" href="assets/apparatus/brass-collar.webp" x="264" y="217" width="35" height="41" preserveAspectRatio="none"/><image class="clock-collar-through" href="assets/apparatus/brass-collar-seated.webp" x="264" y="217" width="35" height="41" preserveAspectRatio="none"/></g>
      <rect x="265" y="300" width="55" height="29" rx="3" fill="#211b13" stroke="#a38658"/><circle class="clock-jewel" cx="292" cy="314" r="7" fill="#665641"/>
    </svg>`;
}

function pendulumStand() {
    return `<svg viewBox="0 0 420 210" aria-hidden="true">
      <image href="assets/apparatus/clock-panel.webp" width="420" height="210" preserveAspectRatio="xMidYMid slice"/>
      <image href="assets/apparatus/workbench-wood.webp" x="0" y="184" width="420" height="26" preserveAspectRatio="none"/>
      <image href="assets/apparatus/register-brass.webp" x="107" y="22" width="12" height="164" preserveAspectRatio="none"/>
      <image href="assets/apparatus/register-brass.webp" x="301" y="22" width="12" height="164" preserveAspectRatio="none"/>
      <image href="assets/apparatus/register-brass.webp" x="107" y="17" width="206" height="16" preserveAspectRatio="none"/>
      <path d="M210 30v155" stroke="#a8b5a3" stroke-dasharray="4 4"/>
      <path d="M164.7 161.4A139 139 0 0 0 255.3 161.4" fill="none" stroke="#ead4a1"/>
      <path d="M210 178v-12M164.7 161.4l4-8M255.3 161.4l-4-8" stroke="#e6c983" stroke-width="2"/>
      <path d="M282 30v139m-5-139h10m-10 139h10" stroke="#e7d3a4"/><text x="291" y="102" fill="#e7d3a4" font-size="15">L</text>
      <g id="pendulumArm"><image href="assets/apparatus/clock-pendulum-rod.webp" x="205" y="27" width="10" height="125" preserveAspectRatio="none"/><image href="assets/apparatus/clock-pendulum-bob.webp" x="193" y="150" width="34" height="39"/></g>
      <circle cx="210" cy="30" r="6" fill="#b89a63" stroke="#44351e" stroke-width="2"/>
    </svg>`;
}

let inventoryArtSerial=0;
function inventoryArtwork(icon) {
    const serial=++inventoryArtSerial;
    if(icon==='tool') return serviceKeyArtwork('satchel');
    if(icon==='collar') return `<svg viewBox="0 0 100 80" aria-hidden="true"><image href="assets/apparatus/brass-collar.webp" x="18" y="3" width="64" height="74" preserveAspectRatio="xMidYMid meet"/></svg>`;
    if(icon==='loupe')return `<svg viewBox="0 0 100 80"><circle cx="39" cy="30" r="24" fill="#819b94" fill-opacity=".65" stroke="#d4b47c" stroke-width="7"/><circle cx="39" cy="30" r="27" fill="none" stroke="#72512d" stroke-width="2"/><path d="M56 49L78 72" stroke="#76532c" stroke-width="13" stroke-linecap="round"/><path d="M56 49L78 72" stroke="#c69d5f" stroke-width="7" stroke-linecap="round"/><path d="M27 19q8-9 18-6" stroke="#e8e9db" stroke-width="3" fill="none"/></svg>`;
    return `<svg viewBox="0 0 100 80"><path d="M26 5H76V73L70 69L64 73L58 69L52 73L46 69L40 73L34 69L26 73Z" fill="#e9d9b5" stroke="#9f875c"/>${[16,23,30,42,49,56].map(y=>`<path d="M33 ${y}H68" stroke="#817664" stroke-width="1"/>`).join('')}${icon==='seal'?'<circle cx="63" cy="59" r="11" fill="#9c5640" stroke="#d5a879" stroke-width="2"/><circle cx="63" cy="59" r="7" fill="none" stroke="#d5a879"/>':''}</svg>`;
}
