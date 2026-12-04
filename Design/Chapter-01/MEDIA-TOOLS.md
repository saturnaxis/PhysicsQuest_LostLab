# Chapter 1 assets, sounds, tools and environmental reactions
Actual baseline inventory paths (see `src/asset-manifest.json` for exact bundled file list). Assets remain in `src/assets/`, with no duplicate binary files here. This sheet records chapter-specific use; full provenance and original recording identifiers in [sound attribution](../SOUND-ATTRIBUTION.md).

| Material | Runtime locations | Purpose |
|---|---|---|
| Hall background/state | `src/assets/arrival-hall.webp`, `arrival-hall-open.webp`, `arrival-bookcases.webp`, `arrival-switchboard.webp`, `arrival-switchboard-open.webp` | Awakening, title vignette, books, reserve door/cabinet |
| Walk | `src/assets/pantheon/` | Sequential woodland and river viewpoints; shared note/stone presentation |
| House | `src/assets/instrument-house/`, `src/assets/polish/` | Principal room and stair/side-room art; tower-arrival boundary |
| Tools and surfaces | `src/assets/apparatus/`, `src/assets/paper/` | Photographic integrated mechanisms, carried key/collar, wrench, loupe, worn notes, red/blue books, journal |
| Music | `src/assets/audio/solitary-waltz.mp3`, `brass-caliper.mp3` | Arrival Hall and Instrument House regional music; walk ambient only |
| Recorded beds | `src/assets/audio/lab-room-tone.mp3`, `pantheon-forest.mp3`, `river-flow.mp3` | Interior, woodland, crossing |

## Reactions and state
| Device | Motion / state | Audio (existing synthesized cues or beds) |
|---|---|---|
| Warden drawer/reserve cabinet | Pull drawer, key and cabinet opening, latch | Drawer, latch, lever |
| Clock | Irregular → regular swing, collar repair | Irregular → steady ticks continuously in active room |
| Timing divider | Controls, accepted receipt, verified gears | Detents and verified gear bed |
| Press | Seat slips/check, handle and stamped permit | Latch, paper, press |
| Generator | Wrench engages/binds/slips; tighten, withdraw; shafts turn | Distinct metal cues, startup and sustained hum |
| Tram | Gate, brake, movement, stopping/landing | Gate/brake, movement bed, departure/arrival cues |
| Title | Slow background breathing | Existing hall ambience/music policy |

v0.1.75 source gains put the estimated Instrument House music −53.6 dBFS below room tone −47.8 dBFS before filtering; forest −60.2 dBFS. Keep saved slider defaults 10% Ambient / 20% Effects / 5% Music. Mechanism beds are synthesized (no extra recording), honor mute/visibility, fade and avoid duplication. Subjective listening outstanding. Reduced motion preserves all restored states and feedback. See `src/ambient.js` and `tests/mechanical_audio.py` for reuse.
