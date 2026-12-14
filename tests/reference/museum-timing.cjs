'use strict';
// Independent reference calculations from the original scientific contracts.
// Compare against the current cumulative source before adopting test expectations.
const gravity=9.8,catchY=-1.8;
const contactTime=Math.sqrt(-2*catchY/gravity),contactVelocity=-gravity*contactTime;
function vertical(t){if(!Number.isFinite(t)||t<0||t>contactTime)throw RangeError('outside free-fall interval');return {y:-.5*gravity*t*t,v:-gravity*t};}
function shutter(delay){if(!Number.isInteger(delay)||delay<0||delay>5)throw RangeError('invalid reference cam setting');const crossingTime=Math.sqrt(2*240/30),shutterX=15*delay*delay;return {delay,shutterX,crossingTime,crossingVelocity:30*crossingTime,offset:shutterX-240,relation:delay<crossingTime?'early':delay>crossingTime?'late':'aligned'};}
module.exports={gravity,catchY,contactTime,contactVelocity,vertical,shutter};
