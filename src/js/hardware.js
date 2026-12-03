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
// Side elevation: one common horizontal rotation axis. The split sleeve clamps
// the two coaxial shaft ends. One captive transverse screw needs final tightening;
// the other is already secured. The bolt turns about its own axis ONLY during service.
function industrialDriveArtwork() {
 return `<svg class="photo-industrial-drive" viewBox="0 0 520 270" role="img" aria-label="Generator shaft on the left and input drive shaft on the right joined by a split clamp sleeve. A wrench tightens its captive screw before both shafts rotate together.">
 <defs>
  <linearGradient id="genCylinder" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#21160f"/><stop offset=".22" stop-color="#967040"/><stop offset=".42" stop-color="#f0d09a"/><stop offset=".65" stop-color="#9b7445"/><stop offset="1" stop-color="#352518"/></linearGradient>
  <linearGradient id="genBolt" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#dfdbcd"/><stop offset=".45" stop-color="#97978c"/><stop offset="1" stop-color="#494d47"/></linearGradient>
  <clipPath id="genShaftClip"><rect x="106" y="115" width="354" height="38" rx="4"/></clipPath>
  <clipPath id="genSleeveClip"><rect x="207" y="95" width="106" height="78" rx="7"/></clipPath>
  <pattern id="genGuardMesh" width="13" height="13" patternUnits="userSpaceOnUse"><path d="M0 0L13 13M13 0L0 13" stroke="#b4ad89" stroke-width=".7" opacity=".58"/></pattern>
 </defs>
 <image href="assets/apparatus/clock-panel.webp" width="520" height="270" preserveAspectRatio="none"/>
 <rect x="7" y="7" width="506" height="256" rx="6" fill="#151a16" fill-opacity=".83" stroke="#887150"/>
 <image href="assets/apparatus/workbench-wood.webp" x="13" y="208" width="494" height="40" preserveAspectRatio="xMidYMid slice"/>
 <image href="assets/apparatus/steel-shaft.webp" x="100" y="115" width="160" height="38" preserveAspectRatio="none"/>
 <image href="assets/apparatus/steel-shaft.webp" x="260" y="115" width="200" height="38" preserveAspectRatio="none"/>
 <g clip-path="url(#genShaftClip)" class="generator-running-only"><g class="generator-shaft-motion" opacity=".43"><path d="M95 121H460M95 140H460M95 159H460" stroke="#dfc59a" stroke-width="2.6"/></g></g>
 <image href="assets/apparatus/generator-housing.webp" x="18" y="34" width="128.9" height="174.7" preserveAspectRatio="none"/>
 <image href="assets/apparatus/generator-bearing.webp" x="382" y="79" width="68.9" height="129.8" preserveAspectRatio="none"/>
 <!-- The sleeve straddles the join. Its longitudinal seam separates the two halves. -->
 <rect x="207" y="95" width="106" height="78" rx="7" fill="url(#genCylinder)" stroke="#bd965b" stroke-width="1.7"/>
 <image href="assets/apparatus/generator-brass-texture.webp" x="207" y="95" width="106" height="78" preserveAspectRatio="none" opacity=".25" clip-path="url(#genSleeveClip)"/>
 <path d="M213 97V171M307 97V171" stroke="#48321d" stroke-width="4"/><path d="M217 98V170M303 98V170" stroke="#e1be82" stroke-width="1.6"/>
 <g class="generator-running-only" clip-path="url(#genSleeveClip)"><g class="generator-sleeve-motion"><path d="M207 104H313M207 143H313M207 182H313" stroke="#e0b975" opacity=".53" stroke-width="5"/></g></g>
 <!-- Clamp ears and the captive screw are projected on the near half. During rotation
      they orbit the shaft horizontally in projection (not about the screw head). -->
 <g class="generator-clamp-face">
  <path d="M208 134H312" stroke="#24180e" stroke-width="4"/>
  <rect x="216" y="121" width="29" height="29" rx="5" fill="url(#genCylinder)" stroke="#c2a170"/>
  <rect x="275" y="121" width="29" height="29" rx="5" fill="url(#genCylinder)" stroke="#c2a170"/>
  <g transform="translate(230.5 135.5)"><path d="M-9 -5L0 -10L9 -5V5L0 10L-9 5Z" fill="url(#genBolt)" stroke="#33382e" stroke-width="1.1"/><path d="M-4 -4L4 4" stroke="#d8bd80" stroke-width="1.5"/></g>
  <g transform="translate(289.5 135.5)"><circle class="generator-bolt-seat" r="13" fill="#302317" stroke="#b18c55" stroke-width="1.5"/><g class="generator-service-bolt"><path d="M-9 -5L0 -10L9 -5V5L0 10L-9 5Z" fill="url(#genBolt)" stroke="#454740" stroke-width="1"/><path d="M-4 -4L4 4" stroke="#e0bb75" stroke-width="1.5"/></g></g>
 </g>
 <!-- The real spanner's open jaws surround the captive bolt, not the sleeve itself. -->
 <g transform="translate(289.5 135.5)"><g class="industrial-tool"><image href="assets/apparatus/industrial-spanner.webp" x="-15" y="-19" width="118" height="38" preserveAspectRatio="none"/></g></g>
 <g class="generator-running-only generator-guard"><rect x="148" y="79" width="232" height="112" rx="6" fill="url(#genGuardMesh)" stroke="#a89569" stroke-width="3"/><path d="M150 83V189M378 83V189" stroke="#d0ac6d" stroke-width="3"/></g>
 <g fill="#e6d6b4" font-size="11" text-anchor="middle"><text x="80" y="28">GENERATOR</text><text x="260" y="28">SPLIT CLAMP SLEEVE</text><text x="432" y="28">TO INPUT DRIVE</text></g>
 <path d="M260 34V87" stroke="#baa17a" stroke-width="1" stroke-dasharray="3 3"/>
 <g class="generator-service-label"><path d="M289 152L270 185" stroke="#d8ba82"/><text x="235" y="197" text-anchor="middle" font-size="10" fill="#ecd4a6">CAPTIVE SCREW</text></g>
 <circle class="industrial-supply-lamp" cx="485" cy="53" r="9" fill="#313d2b" stroke="#b7a26f" stroke-width="3"/>
 <text x="485" y="70" font-size="8" text-anchor="middle" fill="#ddd0b1">SUPPLY</text>
 <text class="generator-idle-label" x="260" y="235" text-anchor="middle" font-size="11" fill="#f2dfb6">DRIVE ISOLATED · SERVICE GUARD OPEN</text>
 <text class="generator-running-only" x="260" y="235" text-anchor="middle" font-size="11" fill="#dceab9">GUARD CLOSED · SHAFTS ROTATE TOGETHER</text>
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
