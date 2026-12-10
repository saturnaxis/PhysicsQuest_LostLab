# v0.3.08 — Chapter 2 documentary and Museum register audit

## Scope and narrative findings

Reviewed the active room registry (42 rooms, 67 targets), the actual evidence strings and documentary presentation, the Chapter 2 consolidation record and Story Bible. 54 evidence views were rendered directly using test fixtures, including the relay instruction record and gated documents; this is a view count, not a new clue count. No retired clues were restored.

| Floor | Narrative function and boundary |
|---|---|
| Crown | Receiving manifest, transfer docket and signal receipt establish independent copies and missing receipt timestamps. Harlan’s margin note raises datum ambiguity. Vale’s separate worked example teaches reference consistency; it is not a historical measurement. |
| Survey | Harlan’s annotation requires comparable horizontal ranges; Vale’s log argues for retaining the bearing despite a suspect clock. The indexed amendment jacket establishes authorization, not sequence or culpability. |
| Drafting | Original C and amended H folios preserve the common datum and different records. Harlan acknowledges authorization; Vale preserves elevation and original strip. Blank reconciliation endorsement is absence of a record, not proof of wrongdoing. |
| Ground | Vale’s three memoranda separate projection, angle and oriented area. Equal magnitudes do not establish identical direction; the certificate cannot identify cause. The Warden Office closure order and retained note establish contrasting evidence and two routes. |
| Undercroft | Vault copy establishes provenance. Drain/support records, distressed masonry, repair order and collapse support the safety warning without settling the timing dispute. The backup chart gives the separate shaft datum after collapse. |

No new plot events or accusations were introduced. Keep each source’s voice, authorship and evidence classification; do not add generic story paragraphs to technical manuals or duplicate removed clues. Chapter 3 should advance the timing question using independent measurements, not a retrospective verdict.

## Documentary presentation

- Crown survey manual uses a wider two-page spread; worked example uses the available horizontal space for its diagram.
- Area memorandum combines its two area expressions into one mathematical list; the illustration sits beside the narrative.
- Shaft datum plate has a compact inset. Original and amended survey folios use a two-column text/diagram layout.
- Existing Harlan/Vale signatures on ordinary records are separated from body text. The canonical journal strings remain unchanged.
- Projection memorandum regenerated with Matplotlib: theta lower within the wedge, explicit R arrow and separate collinear unit-direction arrow. Existing mechanical study retained.

All 54 rendered evidence views fit without horizontal or vertical overflow at 1280×720, 1024×768 and 820×1180 (162 checks). Initial measured overflows were corrected in the six views above (worked example, manual, area memorandum, shaft plate, original and amended folios). Phone document layouts were not exhaustively measured.

## Active evidence-view inventory

Heights are measured dialog content heights in CSS pixels at 1280×720. Gated document views were opened using test fixtures; not a complete campaign traversal.

| Room | ID / record | Kind | Height |
|---|---|---|---:|
| ct-4a | `manifest` — Receiving manifest | Historical record | 257 px |
| ct-4b | `receivingDocket` — Receiving transfer docket | Historical record | 257 px |
| ct-4c | `example` — Vale’s worked example | Witness claim | 535 px |
| ct-4c | `manual` — Survey manual | Observation | 548 px |
| ct-4c | `slip` — Calibration slip | Historical record | 283 px |
| ct-4c | `harlan` — Harlan’s margin note | Witness claim | 293 px |
| ct-4d | `referencePractice` — Reference ring observation | Observation | 269 px |
| ct-4d | `axes` — Datum axis plate | Observation | 633 px |
| ct-4d | `provenance` — Signal receipt | Historical record | 232 px |
| ct-3a | `bearingBrief` — Survey transfer docket | Historical record | 257 px |
| ct-3a | `bearingHarlan` — Director’s annotation | Witness claim | 293 px |
| ct-3b | `bearingAxes` — Bearing instrument plate | Observation | 557 px |
| ct-3b | `bearingManual` — Bearing handbook | Observation | 635 px |
| ct-3b | `bearingVale` — Vale’s instrument log | Witness claim | 268 px |
| ct-3c | `archiveCatalogue` — Archive catalogue | Historical record | 257 px |
| ct-3c | `bearingArchive` — Amended trace jacket | Historical record | 265 px |
| ct-3c | `archiveGlobe` — Survey globe | Observation | 577 px |
| ct-3d | `relay` — Optical relay plate | Observation | 319 px |
| ct-3d | `bearingRange` — Plan-view scale | Measurement / physical record | 596 px |
| ct-3d | `bearingStaff` — Elevation staff | Measurement / physical record | 566 px |
| ct-2a | `draftManual` — Drafting manual | Observation | 635 px |
| ct-2a | `draftVale` — Vale’s drafting note | Witness claim | 304 px |
| ct-2b | `draftC` — Original field notebook C | Measurement / physical record | 429 px |
| ct-2b | `draftPlate` — Projection plate | Observation | 521 px |
| ct-2c | `workshopIndex` — Registration notebook | Observation | 635 px |
| ct-2c | `draftWorkshop` — Reconciliation file | Historical record | 519 px |
| ct-2d | `draftDocket` — Traverse transfer docket | Historical record | 257 px |
| ct-2e | `draftH` — Amended survey H | Measurement / physical record | 441 px |
| ct-2e | `draftHarlan` — Director’s amendment | Witness claim | 297 px |
| ct-1g | `landingNote` — Vale’s landing scrap | Witness claim | 398 px |
| ct-1a | `areaNote` — Vale’s folded area memorandum | Witness claim | 496 px |
| ct-1a | `productsManual` — Comparator handbook | Observation | 635 px |
| ct-1a | `productsPlate` — Ordered arm plate | Observation | 583 px |
| ct-1a | `productsDocket` — Departure docket | Historical record | 283 px |
| ct-1c | `groundVale` — Vale’s retained note | Witness claim | 339 px |
| ct-1c | `groundHarlan` — Director’s departure order | Witness claim | 349 px |
| ct-1c | `angleNote` — Vale’s folded angular memorandum | Witness claim | 532 px |
| ct-1d | `groundCorridor` — Maintenance notice | Historical record | 259 px |
| ct-1d | `underLock` — Service access plate | Observation | 269 px |
| ct-1e | `groundLocker` — Field locker register | Historical record | 257 px |
| ct-1e | `projectionNote` — Vale’s folded projection memorandum | Witness claim | 611 px |
| ct-1h | `groundRoad` — Roadside dispatch copy | Historical record | 257 px |
| ct-b1a | `vaultIndex` — Vault index | Historical record | 257 px |
| ct-b1b | `vaultCopy` — Retained original survey | Measurement / physical record | 327 px |
| ct-b1b | `vaultProvenance` — Copy jacket | Historical record | 524 px |
| ct-b1c | `underSupport` — Support inspection tag | Historical record | 294 px |
| ct-b1d | `underBend` — Cracked masonry notice | Observation | 577 px |
| ct-b1e | `underDrain` — Drain inspection sheet | Historical record | 493 px |
| ct-b1f | `underTransit` — Transit passage plate | Historical record | 269 px |
| ct-b2c | `underChart` — Backup passage survey | Historical record | 646 px |
| ct-b2c | `underAxes` — Shaft datum plate | Observation | 418 px |
| ct-b2c | `underMethod` — Vale’s passage memorandum | Witness claim | 529 px |
| ct-b2d | `underRepair` — Support repair order | Historical record | 261 px |
| ct-b2e | `underEmergence` — Museum service plate | Historical record | 269 px |

## Museum P1 revision

- Three independent integer cylinders per register; separate signs where applicable, bounded detents, no carry/borrow or direct number-key replacement. Coarse rail dragging remains on 10 cm marks, fine settings use whole centimeters.
- Reference run remains −40, +200, +200, +40 cm at 0, 3, 4, 6 s; same analytic motion and supply/datum interlocks. One-unit comparator reports +13 cm/s and 67 cm/s from full precision, not a claim of measurement uncertainty.
- Recording strip is withdrawn once after observation; subsequent replays and reopening retain the visible evidence, without another withdrawal button.
- Scenario version 2 for new/unfinished Museum progress. Existing sealed version-1 tickets and their original 10 cm/s resolution remain valid; old unfinished settings survive but the old trial is cleared. Checkpoint envelope remains version 6.
- Enlarged rail; six registers in compact three-column desktop grid, two on narrower screens. Ticket and recording strip remain adjacent to comparator.

| Viewport | Active dialog height | Certified dialog height | Rail width (CSS px) |
|---|---:|---:|---:|
| 1280×720 | 569 | 594 | 797 |
| 1024×768 | 551 | 608 | 659 |
| 820×1180 | 645 | 671 | 465 |
| 390×844 | 823 | 1038 | 330 |
| 844×390 | 554 | 581 | 496 |

Browser test passed: one-time strip withdrawal, replay persistence, tap and arrow-key independent detents, numeric key ignored, sign selection, wrong trial rejected, correct trial certified, ticket collected, reopen locked. Real device swipes and full-media campaign playback remain unverified.
