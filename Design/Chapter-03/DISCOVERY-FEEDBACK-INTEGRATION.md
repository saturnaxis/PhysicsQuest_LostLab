# Discovery-oriented feedback — next-release integration note

Baseline: cumulative v0.3.18. This is a source overlay for the next release, not a new version or replacement release. Extract at the repository root of v0.3.18 or merge these changes into the next working tree. No deletion is required. Preserve version metadata until the next numbered release.

## Governing principle
A blocked attempt must communicate the local physical state or relevant scientific mismatch as a hint. Do not prescribe a room, a sequence of actions, a numerical answer or an exact setting. Keep discovered operating plates, scientific notebooks, data, labels and control instructions available. Report verified outcomes and safe return/retrieval explicitly. The previous safe return fix is unchanged. A held reference indicator is not evidence that two reference values disagree.

## Implementation
65 text patterns revised in five Museum controllers (carriage/supply, incline/trace, drop, synchronization and railway/reviews). The trace interval status no longer supplies the two required endpoints; its two cursor buttons indicate joint interval readiness instead of individually marking correct endpoints. The actual required interval and its discoverable notebook remain unchanged. The platform distinguishes a docked module from a held controller, and no longer names the Workshop in automatic feedback. No scientific model, checkpoint, route, evidence ID, artwork or interlock has changed. Updated global Style Guide and Game Mechanics, and revised wording assertions in five browser tests without relaxing state assertions.

## Verification in this pass
- 216/216 automated Node tests passed.
- Standalone build passed at the unchanged baseline version.
- Focused Chromium walkthroughs passed: platform empty/docked return, checkpoint restore and boarding feedback; P2 incline/trace; P3 drop; railway restoration and wayside review (20 workspace checks).
- Browser tests used reduced-media fixtures. P1 and P4 full browser walkthroughs and the full-media campaign were not rerun for this wording-only patch; the updated full-campaign and synchronization wording assertions remain to be exercised. No live deployment tested.

## Integration
Fold this patch into v0.3.19 public-gallery release; no additional numbered release is necessary. During final acceptance, apply the same rule to all chapter interfaces, without changing the currently protected earlier chapters in this patch.
