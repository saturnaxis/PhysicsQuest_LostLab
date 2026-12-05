'use strict';
// Ideal continuity model for a fictional, isolated low-voltage relay board.
// All branches have visible conductors on both sides of their contact block.
// One internal contact per stage is open; the other conducts.
const CircuitBoard=(()=>{
 const contacts=Object.freeze([[false,true],[true,false],[false,true],[true,false]].map(Object.freeze));
 const initial=()=>[0,0,1,1];
 const valid=s=>Array.isArray(s)&&s.length===contacts.length&&s.every(v=>v===0||v===1);
 function edges(s){
  if(!valid(s))return [];
  const e=[['positive','pivot-0','feed']];
  contacts.forEach((pair,i)=>{
   for(let b=0;b<2;b++){
    const input=`contact-${i}-${b}-in`,output=`contact-${i}-${b}-out`;
    if(s[i]===b)e.push([`pivot-${i}`,input,`throw-${i}-${b}`]);
    if(pair[b])e.push([input,output,`bridge-${i}-${b}`]);
    e.push([output,`join-${i}`,`out-${i}-${b}`]);
   }
   e.push([`join-${i}`,i===contacts.length-1?'load-in':`pivot-${i+1}`,`link-${i}`]);
  });
  e.push(['load-in','load-out','load'],['load-out','negative','return']);
  return e;
 }
 function trace(s){
  const graph=edges(s),seen=new Set(['positive']),queue=[['positive',[]]];
  while(queue.length){const [node,path]=queue.shift();if(node==='negative')return {powered:path.includes('load'),path};
   for(const [a,b,id] of graph){const next=a===node?b:b===node?a:null;if(next&&!seen.has(next)){seen.add(next);queue.push([next,[...path,id]]);}}
  }
  return {powered:false,path:[]};
 }
 return Object.freeze({contacts,initial,valid,edges,trace});
})();
if(typeof module==='object')module.exports=CircuitBoard;
