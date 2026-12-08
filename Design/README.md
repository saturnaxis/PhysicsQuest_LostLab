# Lost Laboratory — design library

**Current executable: v0.2.20.** Chapter 1 puzzle baseline remains v0.1.75; discovery, cursors, handwriting and archival ticket presentation have been updated; Cartography Tower’s four common investigations and overland departure are playable; P4 is decomposed into three linked instruments. The optional underground route is playable; the clue pass is complete and principal art is in its first registered production pass; all 42 room views now have production plates; audio and environmental reactions remain planned. The `Design/` folder is developer/faculty-facing, with spoilers and answer contracts; do not publish it as student-facing instructions. The Pages build publishes `dist/`, not this folder.

## Document ownership

| File | Audience and authority | When to update |
|---|---|---|
| [STYLE-GUIDE.md](STYLE-GUIDE.md) | Game-wide visual, interaction, accessibility and audio standards; full cumulative guide | Review every release; advance the exact review marker even if unchanged |
| [GAME-MECHANICS.md](GAME-MECHANICS.md) | Shared interaction and state contracts; not chapter-specific numerical answers | Whenever reusable behavior changes |
| [PUZZLE-LOG.md](PUZZLE-LOG.md) | Master puzzle catalog, teaching alignment, status, detailed contract links | At design approval, implementation and verification |
| [STORY-BIBLE.md](STORY-BIBLE.md) | Canonical story facts, reveal boundaries, witness claims and unresolved questions | On narrative decision or changed shipped evidence |
| [DEVELOPMENT-MAP.md](DEVELOPMENT-MAP.md) | Campaign structure, dependencies, area status and release order | At milestone changes |
| [GAME-DEVELOPMENT-NARRATIVE.md](GAME-DEVELOPMENT-NARRATIVE.md) | Running faculty-facing account of how and why the game is made, connected to the course | After each completed chapter; revise introduction and section overview |
| [DEVELOPMENT.md](DEVELOPMENT.md) | Full technical history, commands, source map and regression guidance | At each implementation release |
| [SOUND-ATTRIBUTION.md](SOUND-ATTRIBUTION.md) | Actual asset credits and edit provenance | When recording, encoding or attribution changes |

## Chapter folders

| Chapter | Location | Status |
|---|---|---|
| [01](Chapter-01/README.md) | Arrival Hall, Pantheon Walk, Instrument House and tram boundary | Implemented v0.1.75 |
| [02](Chapter-02/README.md) | Cartography Tower and alternative exits | Four common investigations and both route boundaries playable; final polish planned |
| [03](Chapter-03/README.md) | Museum of Motion | Concept only |
| [04](Chapter-04/README.md) | Coastal Signal Station | Existing standalone prototype; frozen until Chapter 3 complete |
| [05](Chapter-05/README.md)–[08](Chapter-08/README.md) | Unit 2 | Reserved |
| [09](Chapter-09/README.md)–[11](Chapter-11/README.md) | Unit 3 | Reserved |
| [12](Chapter-12/README.md)–[14](Chapter-14/README.md) | Unit 4 | Reserved |

Use the [chapter authoring checklist](CHAPTER-TEMPLATE.md). For every developed chapter: README (status and ownership), fixed map + machine-readable topology if appropriate, CHAPTER-STYLE (local visual choices), puzzle contracts, lore, media/animation plan and release roadmap. Prefer one combined media plan with music, ambience, tools, art and reactions in clearly named sections, splitting only when genuinely useful. Runtime assets remain in `src/assets/` and the manifest, not duplicated here. Raw masters or prompt notes may be stored under chapter production folders if license and size permit; list actual runtime paths and provenance. Reserve folders contain no invented floor plan or scientific content.

## Contributor workflow
1. Read game-wide guides and the chapter README; confirm chapter source material and status.
2. Freeze cardinal layout and data contract before implementation. Update chapter files before creating art. Keep the global puzzle log, story bible and development map synchronized by stable IDs.
3. Implement a vertical slice, run numerical and map tests, then expand. Only promote proposed content after checking the executable source. Link test logs and provenance, distinguish emulated tests from student playtests.
4. At each release review STYLE-GUIDE and update technical history plus chapter records. At a chapter-completion milestone, add a durable faculty narrative section and revise the introduction and contents. Record remaining limitations; do not claim learning effectiveness without data.
5. Maintain root CHANGELOG, README and package versions. The release workflow validates `Design/STYLE-GUIDE.md`. Old root documents are redirects for existing links and archive-overlay compatibility. Paths shown in code spans generally start at repository root unless explicitly relative to a chapter folder.

[Historical plans](Archive/README.md) are preserved as provenance, not operative instructions.


For continuity across conversations, use [RELEASE-HANDOFF.md](RELEASE-HANDOFF.md) as the current development entry point and append a row to [CONTEXT-LOG.md](CONTEXT-LOG.md) at each packaged release.

The current [standards audit and loupe plan](BACK-PROPAGATION-AUDIT.md) defines the proposed next polish milestone and Chapter 4 freeze.
