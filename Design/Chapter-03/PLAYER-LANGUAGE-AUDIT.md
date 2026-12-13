# Chapter 3 player-facing language audit

Baseline: v0.3.18 plus discovery-feedback patch. This is a cumulative text patch for the next release, not a new numbered build. Internal IDs, save formats, scientific models and artwork remain unchanged.

## Wording changes

| Controller | Before | After | Occurrences |
|---|---|---|---:|
| museum-railway.js | Prove route | Check track alignment | 1 |
| museum-railway.js | Throw points I | Move points lever I | 2 |
| museum-railway.js | Commission controller | Engage departure mechanism | 1 |
| museum-railway.js | Seat portable timing module | Insert timing module | 1 |
| museum-railway.js | Commissioning held:  | Departure mechanism held:  | 1 |
| museum-railway.js | Controller commissioned. The portable module remains in the socket. | Departure mechanism engaged. The timing module remains in its socket. | 1 |
| museum-railway.js | All three reference indicators are lit; the commissioning latch remains held. | All three lamps are lit. The departure latch is still closed. | 1 |
| museum-railway.js | Coastal town reached. Timing module retained. Chapter 4 awaits a later release. | The train rests at the coastal town station. The timing module is safely in your satchel. | 1 |
| museum-railway.js | Passenger carriage · onward reference ready | Passenger carriage · ready to leave | 1 |
| museum-railway.js | Local onward controller | Signal release lever | 1 |
| museum-railway.js | Wayside onward controller | Wayside signal box | 1 |
| museum-railway.js | Pull restore lever | Pull signal release lever | 1 |
| museum-railway.js | Onward controller restored | Signal released | 1 |
| museum-railway.js | Both local references must be confirmed. | Two reference lamps sit beside the signal lever. | 1 |
| museum-railway.js | The interlock is held; the local reference indicators are not both lit. | The signal lever will not move. One or both reference lamps are dark. | 1 |
| museum-railway.js | The local onward controller has been released. | The wayside signal is clear. | 1 |
| museum-railway.js | Sweep and verify reference | Test reference | 1 |
| museum-railway.js | Confirmation latched. | The reference lamp is lit. | 1 |
| museum-railway.js | The local reference is not yet confirmed. | The reference lamp is dark. | 1 |
| museum-railway.js | Wayside motion-reference reader | Wayside motion recorder | 1 |
| museum-railway.js | Motion-reference reader | Motion recorder | 1 |
| museum-railway.js | Inspect motion-reference reader | Inspect motion recorder | 1 |
| museum-railway.js | The selected interval does not span the recorded journey. | The selected interval leaves part of the recorded journey outside the markers. | 1 |
| museum-railway.js | Survey disagreement. The plan scale, direction and radial length describe the same offset. | The readings disagree. The scale, directions and radial arm all describe the same offset. | 1 |
| museum-railway.js | Railway commissioned | Departure mechanism restored | 1 |
| museum-railway.js | Route:'Proven' | Route:'Aligned' | 1 |
| museum-railway.js | Revisit the crossing view | Look back at the crossing | 1 |
| museum-railway.js | Revisit the coastal approach | Look back at the coastal approach | 1 |
| museum-railway.js | Transport instrument service · drive linkage, portable timing reference and onward route. | Railway departure gear · drive, timing and track alignment. | 1 |
| museum-railway.js | The selected rails end short of the coastal town. | The indicator stays dark. The selected track leads into a siding. | 1 |
| museum-railway.js | Return to wayside instruments | Return to relay house | 1 |
| museum.js | Level-track pilot complete. The ticket is in the Field Satchel. | The level-track certificate is in your Field Satchel. | 1 |
| museum.js | Museum investigation complete. | The departure log is signed. | 1 |
| museum.js | The dispatch latch requires the portable timing module. | The dispatch door is locked. A timing-module emblem is engraved on the latch. | 1 |
| museum.js | Level-track certificate · mo-level-v1 | Level-track certificate | 1 |
| museum.js |  · legacy certificate |  · original register scale | 1 |
| museum.js | Route proven | Track alignment | 1 |
| museum.js | Railway commissioned | Departure mechanism restored | 1 |
| museum.js | Wayside survey review | Wayside survey reference | 1 |
| museum.js | Wayside motion review | Wayside motion reference | 1 |
| museum.js | Dispatch recorded. Railway commissioning and wayside confirmations remain. | The departure log is signed. The railway awaits. | 1 |
| museum.js | Complete the three independent references, seat their certificates and synchronize the isolated shutter. | The Museum once tested the instruments that kept the railway running. Explore the exhibits and recover its timing reference. | 1 |
| museum.js | Restore and certify the level carriage | Investigate the level carriage | 1 |
| museum.js | Recover the incline recording and certify acceleration | Investigate the incline recording | 1 |
| museum.js | Certify the vertical drop reference | Investigate the drop clocks | 1 |
| museum.js | Record the dispatch | Examine the departure log | 1 |
| museum.js | mo-module-v1'}</p> | in your Field Satchel'}</p> | 1 |
| museum.js | title:'mo-level-v1' | title:'Level-track certificate' | 1 |
| museum.js | title:'mo-incline-v1' | title:'Acceleration certificate' | 1 |
| museum.js | title:'mo-drop-v1' | title:'Drop-reference certificate' | 1 |
| museum.js | title:'mo-timing-v1' | title:'Timing certificate' | 1 |
| museum.js | title:'mo-module-v1' | title:'Portable timing module' | 1 |
| museum.js | Source:'mo-timing-v1' | Source:'Timing certificate' | 1 |
| museum.js | ${esc(id)}</text> | ${esc(rooms[id].name)}</text> | 1 |
| museum.js | Prediction run complete. Verify the comparator. | The prediction run is recorded. The verification latch is free. | 1 |
| museum.js | Comparator aligned. Withdraw the level-track certificate. | The comparator agrees. A certificate has emerged from the tray. | 1 |
| museum-incline.js | Acceleration certificate · mo-incline-v1 | Acceleration certificate | 1 |
| museum-incline.js | Interval interlock: A = | Interval not accepted: A = | 1 |
| museum-incline.js | The comparator needs a measured interval of the kind described in the notebook; the covered observation cannot be an endpoint. | The comparator needs a measured interval; the notebook may explain which readings are usable. | 1 |
| museum-incline.js | Align the light upon the receiver before releasing the keeper. Slide each center along its guide; turn the brass handle to rotate. | The lamp casts a narrow beam. The mirrors slide along their guides and turn on brass handles. | 1 |
| museum-incline.js | Paper fed · withdraw to read | Recording strip exposed | 1 |
| museum-incline.js | Comparison recorded. The verification latch is ready. | Comparison recorded. The verification latch is free. | 2 |
| museum-incline.js | ; step ${step} | ; divisions of ${step} | 1 |
| museum-drop.js | Drop-reference certificate · mo-drop-v1 | Drop-reference certificate | 1 |
| museum-drop.js | Reference verified. Withdraw the certificate. | The clocks agree with the reference. A certificate rests in the tray. | 1 |
| museum-drop.js | The clock reset is interlocked with the catch and shield. | The reset knob will not turn; the catch and shield latches share its linkage. | 1 |
| museum-sync.js | Timing certificate · mo-timing-v1 | Timing certificate | 1 |
| museum-sync.js | Reference sources':t.sources.join(' · ') | Reference sources':'Level track · Acceleration · Drop reference' | 1 |
| museum-sync.js | Record dispatch and complete museum | Sign departure log | 1 |
| museum-sync.js | Museum investigation complete. | The departure log is signed. | 1 |
| museum-sync.js | Record the verified investigations and recovered timing module in the departure log. | The departure log has space for the recovered timing module and the results of the current tests. | 1 |
| museum-sync.js | Trigger synchronization · timing module | Shutter timing bench | 1 |
| museum-art.js | Temporary museum room illustration | Museum room | 1 |
| museum-diorama.js | The surviving recording does not establish why the train halted. | The reel ends here. The reason for the stop is not recorded. | 1 |

Additional changes: field objective code replaced by a field-record label; Museum-only objectives footer; map labels use room names rather than implementation slugs. Existing physical operating instructions, scientific units and historical testimony retained.
