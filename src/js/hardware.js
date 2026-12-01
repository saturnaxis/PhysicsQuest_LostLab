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
  <path d="M17 11h-2v3h-3v5h8v-5h-3Z" fill="#273032"/>
</svg><svg class="coupling-tool" viewBox="0 0 46 85">
  <path d="M5 6 11 2v14l12 7 12-7V2l6 4c8 12 3 27-12 33l-1 39a5 5 0 0 1-10 0l-1-39C2 33-3 18 5 6Z" fill="#929fa5" stroke="#283238" stroke-width="2"/>
  <path d="M8 19q4 11 14 14l1 44M37 20q-3 7-9 10" fill="none" stroke="#e5eceb" stroke-width="2" stroke-linecap="round"/>
</svg>`;
