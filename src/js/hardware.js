'use strict';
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
// Belt and wheels share a single viewBox. The tool is removed before the drive rotates.
function industrialDriveArtwork() {
 return `<svg class="photo-industrial-drive" viewBox="0 0 420 220" aria-hidden="true">
 <image href="assets/apparatus/clock-panel.webp" width="420" height="220" preserveAspectRatio="none"/>
 <rect x="8" y="8" width="404" height="204" rx="6" fill="#181a17" fill-opacity=".7" stroke="#9e8056"/>
 <image href="assets/apparatus/steel-shaft.webp" x="256" y="100" width="88" height="20" preserveAspectRatio="none"/>
 <path d="M90 32 L256 65 A45 45 0 0 1 256 155 L90 188 A78 78 0 0 1 90 32Z" fill="none" stroke="#33271e" stroke-width="13"/>
 <path class="industrial-belt" d="M90 32 L256 65 A45 45 0 0 1 256 155 L90 188 A78 78 0 0 1 90 32Z" fill="none" stroke="#8e7660" stroke-opacity=".45" stroke-width="1.7" stroke-dasharray="2 5"/>
 <g transform="translate(90 110)"><g class="industrial-wheel"><image href="assets/apparatus/industrial-flywheel.webp" x="-78" y="-78" width="156" height="156" preserveAspectRatio="none"/></g></g>
 <g transform="translate(256 110)"><g class="industrial-pulley"><image href="assets/apparatus/industrial-pulley.webp" x="-45" y="-45" width="90" height="90" preserveAspectRatio="none"/></g></g>
 <image href="assets/apparatus/bench-bearing.webp" x="285" y="95" width="48" height="54"/>
 <g transform="translate(340 110)"><g class="industrial-coupling"><image href="assets/apparatus/industrial-coupling.webp" x="-23" y="-23" width="46" height="46" preserveAspectRatio="none"/></g></g>
 <g transform="translate(340 110)"><g class="industrial-tool"><image href="assets/apparatus/industrial-spanner.webp" x="-22" y="-17" width="113" height="34" preserveAspectRatio="none"/></g></g>
 <circle class="industrial-supply-lamp" cx="385" cy="30" r="8" fill="#313d2b" stroke="#b7a26f" stroke-width="3"/>
 <text x="385" y="51" font-size="8" text-anchor="middle" fill="#ddd0b1">SUPPLY</text>
 </svg>`;
}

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
    if(icon==='dispatch') return `<svg viewBox="0 0 100 80" aria-hidden="true"><image href="assets/apparatus/register-brass.webp" x="9" y="16" width="82" height="48" preserveAspectRatio="none"/><circle cx="17" cy="40" r="4" fill="#29251c"/><text x="53" y="45" text-anchor="middle" font-size="18" fill="#2e2418">S–02</text></svg>`;
    if(icon==='collar') return `<svg viewBox="0 0 100 80" aria-hidden="true"><image href="assets/apparatus/brass-collar.webp" x="18" y="3" width="64" height="74" preserveAspectRatio="xMidYMid meet"/></svg>`;
    if(icon==='loupe')return `<svg viewBox="0 0 100 80"><circle cx="39" cy="30" r="24" fill="#819b94" fill-opacity=".65" stroke="#d4b47c" stroke-width="7"/><circle cx="39" cy="30" r="27" fill="none" stroke="#72512d" stroke-width="2"/><path d="M56 49L78 72" stroke="#76532c" stroke-width="13" stroke-linecap="round"/><path d="M56 49L78 72" stroke="#c69d5f" stroke-width="7" stroke-linecap="round"/><path d="M27 19q8-9 18-6" stroke="#e8e9db" stroke-width="3" fill="none"/></svg>`;
    return `<svg viewBox="0 0 100 80"><path d="M26 5H76V73L70 69L64 73L58 69L52 73L46 69L40 73L34 69L26 73Z" fill="#e9d9b5" stroke="#9f875c"/>${[16,23,30,42,49,56].map(y=>`<path d="M33 ${y}H68" stroke="#817664" stroke-width="1"/>`).join('')}${icon==='seal'?'<circle cx="63" cy="59" r="11" fill="#9c5640" stroke="#d5a879" stroke-width="2"/><circle cx="63" cy="59" r="7" fill="none" stroke="#d5a879"/>':''}</svg>`;
}
