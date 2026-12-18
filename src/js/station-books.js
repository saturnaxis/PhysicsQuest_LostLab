'use strict';
// Chapter 4 reference leaves are authored separately from scenario evidence.
// Nothing in this reader computes or reveals a seeded solution.
const sbM = body => '<math display="block"><mrow>'+body+'</mrow></math>';
const sbI = s=>'<mi>'+s+'</mi>', sbN=s=>'<mn>'+s+'</mn>', sbO=s=>'<mo>'+s+'</mo>';
const sbSub=(a,b)=>'<msub>'+sbI(a)+sbI(b)+'</msub>';
const sbPow=(a,b)=>'<msup><mrow>'+a+'</mrow>'+sbN(b)+'</msup>';
const sbFrac=(a,b)=>'<mfrac><mrow>'+a+'</mrow><mrow>'+b+'</mrow></mfrac>';
const sbPar=a=>sbO('(')+a+sbO(')');
const sbSqrt=a=>'<msqrt><mrow>'+a+'</mrow></msqrt>';
const sbEq=sbO('='),sbMinus=sbO('−'),sbPlus=sbO('+'),sbHalf=sbFrac(sbN(1),sbN(2)),sbVo=sbSub('v','o'),sbCos=sbI('cos')+sbI('θ'),sbSin=sbI('sin')+sbI('θ');
const sbX=sbI('x'),sbY=sbI('y'),sbT=sbI('t'),sbG=sbI('g'),sbDx=sbI('Δ')+sbX,sbDy=sbI('Δ')+sbY;
const sbDiagram=(label,body)=>'<svg class="station-book-diagram" viewBox="0 0 320 155" role="img" aria-label="'+label+'"><g class="sketch-construction" fill="none" stroke="#8a6944" stroke-width=".65" opacity=".48"><path d="M18 137H304M35 9V145M24 132l20 10m-12-12 20 10m-12-12 20 10m-12-12 20 10m-12-12 20 10m-12-12 20 10m-12-12 20 10m-12-12 20 10"/><path d="M151 10v6m-3-3h6M299 126v6m-3-3h6"/></g><g class="sketch-ink">'+body+'</g></svg>';
const sbAxes='<path d="M35 126H290M35 126V15" stroke="#5b5140" stroke-width="1.6" fill="none"/><path d="m284 122 6 4-6 4m-253-109 4-6 4 6" stroke="#5b5140" fill="none"/><text x="292" y="141">x</text><text x="19" y="19">y</text>';
const sbTrajectory=sbDiagram('A curved projectile path with rightward displacement and a descending arrival',sbAxes+'<path d="M35 126Q165 -43 278 101" fill="none" stroke="#7a4536" stroke-width="3"/><path d="M278 101V126M35 101H278" stroke="#695b46" stroke-dasharray="4 4"/><circle cx="278" cy="101" r="4" fill="#7a4536"/><text x="215" y="87">receiver</text>');
const sbVector=sbDiagram('Displacement from A to B, resolved into horizontal and vertical components',sbAxes+'<path d="M64 103H246V38" stroke="#6e5b43" stroke-dasharray="5 4" fill="none"/><path d="M64 103 246 38l-12 2m12-2-8 9" stroke="#315d69" stroke-width="3" fill="none"/><circle cx="64" cy="103" r="4"/><circle cx="246" cy="38" r="4"/><text x="51" y="94">A</text><text x="251" y="32">B</text><text x="125" y="119">Δx</text><text x="254" y="78">Δy</text>');
const sbFerry=sbDiagram('Boat aims north of east; southward current cancels its northward component', '<path d="M35 108H285" stroke="#315d69" stroke-width="3"/><path d="M35 108 235 35" stroke="#8b5434" stroke-width="3"/><path d="M235 35V108" stroke="#477685" stroke-width="3"/><path d="m274 103 11 5-11 5m-50-72 11-6-2 12m-3 50 5 11 5-11" fill="none" stroke="#443b2e" stroke-width="2"/><text x="77" y="50">boat / water</text><text x="248" y="77">current</text><text x="87" y="130">shore velocity → east</text>');
const sbRotor=sbDiagram('Radius and tangential velocity on a circle; acceleration toward center', '<circle cx="153" cy="80" r="56" fill="none" stroke="#69583f" stroke-width="2"/><path d="M153 80H209M209 80V19" stroke="#315d69" stroke-width="3"/><path d="M209 80H172" stroke="#8b5434" stroke-width="3"/><path d="m177 75-9 5 9 5m27-55 5-11 5 11" stroke="#443b2e" fill="none" stroke-width="2"/><text x="175" y="95">r</text><text x="215" y="30">v</text><text x="171" y="69">a</text>');
const sbLeaf=(heading,html)=>({heading,html});
const stationBooks=Object.freeze({
 'survey-manual':{title:'Survey handbook',binding:'blue',leaves:[
 sbLeaf('Positions and origins','<p>A position is measured from an agreed origin. Displacement describes the change between two positions, not either position alone.</p>'+sbVector),
 sbLeaf('Signed components','<p>Use the same origin; subtract launcher from receiver.</p>'+sbM(sbDx+sbEq+sbSub('x','receiver')+sbMinus+sbSub('x','launcher'))+sbM(sbDy+sbEq+sbSub('y','receiver')+sbMinus+sbSub('y','launcher'))+'<p>Positive x: toward receiver. Positive y: upward.</p>'),
 sbLeaf('Reading the survey','<p>Each horizontal or vertical displacement is signed. A negative result means motion opposite that axis.</p><p>For example, from (2, 5) m to (8, 3) m, the travel is +6 m and −2 m. These are example positions only.</p>'),
 sbLeaf('Checking alignment','<p>Translate the head from its launcher datum, not from the map origin. The return signal verifies the actual alignment.</p><p>Check the signs, units, and both components before testing.</p>')]},
 'lab-manual':{title:'Motion handbook',binding:'blue',leaves:[
 sbLeaf('Independent motion','<p>A horizontal launch starts with no vertical velocity. In the absence of air resistance, gravity acts only on the vertical component.</p>'+sbDiagram('Horizontal release with vertical drop h',sbAxes+'<path d="M35 30Q145 30 250 126" stroke="#7a4536" stroke-width="3" fill="none"/><path d="M35 30H250M250 30V126" stroke="#695b46" stroke-dasharray="5 4"/><text x="262" y="80">h</text><text x="47" y="24">release</text>')),
 sbLeaf('Vertical displacement','<p>Choose up as positive. Since the initial vertical velocity is zero, the vertical displacement after time t is negative.</p>'+sbM(sbDy+sbEq+sbMinus+sbHalf+sbG+sbPow(sbT,2))+'<p>Here g is the positive magnitude of gravitational acceleration.</p>'),
 sbLeaf('The fall interval','<p>The drop height h is positive, whereas the displacement is −h. Substitute and solve for the positive time.</p>'+sbM(sbT+sbEq+sbSqrt(sbFrac(sbN(2)+sbI('h'),sbG)))+'<p>Use the stated model height and gravity.</p>'),
 sbLeaf('Horizontal travel','<p>During the same interval, horizontal velocity stays constant.</p>'+sbM(sbDx+sbEq+sbSub('v','x')+sbT)+sbM(sbSub('v','x')+sbEq+sbFrac(sbDx,sbT))+'<p>Use distance and time with consistent units.</p>'),
 sbLeaf('Timing and comparison','<p>The flight timer records the start and impact interval. A separate comparison carriage requires that measured interval, and its predicted travel depends on the selected speed.</p><p>Compare the predicted result to the recorded landing mark.</p>'),
 sbLeaf('Instrument precision','<p>Keep extra digits during calculation. Round final time and range to the specified significant figures, and speed to the marked detent.</p><p>Record the measurement and compare it with the model before accepting the calibration.</p>')]},
 'draft-book':{title:'Kinematics notebook',binding:'vale-blue',author:'Vale',leaves:[
 sbLeaf('The muzzle datum','<p>I take the muzzle as origin, with right and up positive. The displacement is measured from the launcher, not from the survey origin.</p>'+sbTrajectory),
 sbLeaf('Initial velocity','<p>I resolve the launch speed at elevation θ above the horizontal.</p>'+sbM(sbSub('v','x,o')+sbEq+sbVo+sbCos)+sbM(sbSub('v','y,o')+sbEq+sbVo+sbSin)),
 sbLeaf('Horizontal equation','<p>The horizontal velocity is constant in this model. Thus the horizontal displacement after time t is</p>'+sbM(sbX+sbEq+sbVo+sbCos+sbT)+'<p>The flight time is shared by both components.</p>'),
 sbLeaf('Vertical equation','<p>Gravity changes the vertical component. Up is positive, so the acceleration is −g.</p>'+sbM(sbY+sbEq+sbVo+sbSin+sbT+sbMinus+sbHalf+sbG+sbPow(sbT,2))+'<p>I use the same t as in the horizontal equation.</p>'),
 sbLeaf('Eliminating time','<p>I eliminate time using the horizontal equation.</p>'+sbM(sbY+sbEq+sbX+sbI('tan')+sbI('θ')+sbMinus+sbFrac(sbG+sbPow(sbX,2),sbN(2)+sbPow(sbPar(sbVo+sbCos),2)))+'<p>Square the entire horizontal speed.</p>'),
 sbLeaf('The receiver','<p>I add half the opening height to its lower edge. Arrival must be descending.</p>'+sbM(sbSub('v','y')+sbEq+sbVo+sbSin+sbMinus+sbG+sbT)+'<p>I retain guard digits until the final detent. — M. Vale</p>')]},
 'relay-manual':{title:'Navigation handbook',binding:'blue',leaves:[
 sbLeaf('Relative velocity','<p>A boat’s velocity relative to shore is the sum of its velocity relative to water and the current.</p>'+sbFerry),
 sbLeaf('Local convention','<p>East is forward along the crossing. The helm angle θ is measured south of east, so a northward heading is negative.</p>'+sbM(sbSub('v','south,shore')+sbEq+sbSub('v','boat')+sbSin+sbPlus+sbSub('v','current'))),
 sbLeaf('No drift','<p>A straight crossing requires the southward shore-relative component to be zero. The boat must point into a southward current.</p>'+sbM(sbSub('v','south,shore')+sbEq+sbN(0))+'<p>Use water-relative engine speed, not shore-relative speed.</p>'),
 sbLeaf('Crossing check','<p>Check that the heading is on the correct side of east. Use the angle to the nearest marked degree fraction; the dock lamp verifies actual arrival.</p><p>The eastward speed is the boat’s horizontal component. Current and engine speeds are specified at the dock.</p>')]},
 'roof-log':{title:'Vale’s roof log',binding:'vale-blue',author:'Vale',leaves:[
 sbLeaf('One revolution','<p>I mark the radius from the axis to the rim. One revolution covers the circumference.</p>'+sbRotor),
 sbLeaf('Rim speed','<p>I divide one circumference by the measured period T to obtain the rim speed.</p>'+sbM(sbI('v')+sbEq+sbFrac(sbN(2)+sbI('π')+sbI('r'),sbI('T')))),
 sbLeaf('Changing direction','<p>I keep the rim speed constant. Its direction changes; the acceleration points toward the centre.</p>'+sbM(sbSub('a','c')+sbEq+sbFrac(sbPow(sbI('v'),2),sbI('r')))),
 sbLeaf('Calibration','<p>I substitute the rim speed in the acceleration relation to obtain the period corresponding to the required centripetal acceleration.</p>'+sbM(sbSub('a','c')+sbEq+sbFrac(sbN(4)+sbPow(sbI('π'),2)+sbI('r'),sbPow(sbI('T'),2)))+'<p>I retain the unrounded period; the instrument accepts hundredths of a second. — M. Vale</p>')]}
});
function stationBookPageRange(index,count,narrow){const size=narrow?1:2;const first=Math.min(count-1,Math.max(0,Math.floor(index/size)*size));return [first,Math.min(count,first+size)];}
function stationBookDialog(){return '<dialog id="stationBook409" class="station-book-dialog" aria-labelledby="stationBookTitle"><header class="dialog-head"><h2 id="stationBookTitle"></h2><button id="stationBookClose" type="button" autofocus>Close</button></header><div class="station-book-spread" id="stationBookSpread"></div><nav class="station-book-nav" aria-label="Book pages"><button id="stationBookPrev" type="button" aria-label="Previous pages">‹ Previous</button><output id="stationBookPage" class="sr" aria-live="polite"></output><button id="stationBookNext" type="button" aria-label="Next pages">Next ›</button></nav></dialog>';}
// The original archival record remains authoritative; only its physical presentation changes.
function openStationRecordBook(entry,trigger){
    const separator=entry.text.lastIndexOf(' — ');
    const body=separator<0?entry.text:entry.text.slice(0,separator);
    const signature=separator<0?'':'<p class="station-record-signature">'+esc(entry.text.slice(separator+1))+'</p>';
    return openStationBook(entry.id,trigger,entry.text,{title:entry.title,binding:'archive',leaves:[sbLeaf(esc(entry.title),'<p>'+esc(body)+'</p>'+signature)]});
}
function openStationBook(id,trigger,summary,book=stationBooks[id]){
    if(!book)return false;
    const dialog=$('stationBook409'),spread=$('stationBookSpread'),mq=matchMedia('(max-width: 760px), (max-height: 540px)');
    let index=0;const count=book.leaves.length;dialog.dataset.recordBook=String(count===1);
    if(summary===undefined)summary=Object.values(stationEvidence).flat().find(e=>e.id===id)?.text??(id==='roof-log'?'Rotor rim speed and centripetal acceleration.':'I take the muzzle as origin, with right and up positive. The horizontal component remains constant while gravity changes the vertical component. — M. Vale; x = vₒ cos(θ)t; y = vₒ sin(θ)t − gt²/2.');
    record(id,book.title,summary);
    function paint(){const [first,end]=stationBookPageRange(index,count,mq.matches);spread.dataset.binding=book.binding;spread.dataset.author=book.author||'manual';spread.dataset.single=String(mq.matches);spread.innerHTML=book.leaves.slice(first,end).map((leaf,i)=>'<article class="station-book-leaf"><h3>'+leaf.heading+'</h3>'+leaf.html+'<footer>'+String(first+i+1)+'</footer></article>').join('');$('stationBookPage').textContent=(first+1)+(end-first>1?'–'+end:'')+' / '+count;spread.scrollTop=0;$('stationBookPrev').disabled=first===0;$('stationBookNext').disabled=end===count;const focused=document.activeElement;if(count>1&&focused?.disabled)($('stationBookNext').disabled?$('stationBookPrev'):$('stationBookNext')).focus();}
    function turn(delta){const [first,end]=stationBookPageRange(index,count,mq.matches);const next=delta>0?end:first-(mq.matches?1:2);if(next<0||next>=count)return;index=next;paint();stationAmbient.cue('paper');}
    const key=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();turn(e.key==='ArrowRight'?1:-1);}};
    function close(){mq.removeEventListener('change',paint);dialog.removeEventListener('keydown',key);trigger?.focus({preventScroll:true});}
    $('stationBookTitle').textContent=book.title;$('stationBookClose').onclick=()=>dialog.close();$('stationBookPrev').onclick=()=>turn(-1);$('stationBookNext').onclick=()=>turn(1);mq.addEventListener('change',paint);dialog.addEventListener('keydown',key);dialog.addEventListener('close',close,{once:true});paint();stationAmbient.cue('paper');dialog.showModal();return true;
}
if(typeof module==='object')module.exports={stationBooks,stationBookPageRange};
