'use strict';
// Shared certificate contract: a typed, verified record may be copied into a matching
// instrument reader, without consuming the research record or awarding it twice.
const LabTickets=Object.freeze({
    matches(ticket,type){return !!ticket&&ticket.type===type&&ticket.verified===true;},
    insert(ticket,type,state,slot){if(!this.matches(ticket,type))return false;state[slot]=true;return true;},
    slotMarkup(id,type,loaded,locked){return `<button type="button" class="ticket-slot secondary${loaded?' ticket-seated':''}" id="${id}" aria-label="${loaded?'Seated':'Insert'} certificate ${type}" ${loaded||locked?'disabled':''}><span class="ticket-reader-mouth" aria-hidden="true"></span><span class="ticket-emboss">${type}</span><span>${loaded?'Certificate seated':'Empty certificate slot'}</span>${loaded?'<span class="ticket-paper-edge" aria-hidden="true"></span>':''}</button>`;}
});
if(typeof module==='object')module.exports=LabTickets;
