# v0.2.07 circuit maze design handoff

Extract this archive into the repository root to add `Design/Chapter-02/Circuit-Maze/`. It adds five design files and this README only; it does not replace runtime source, existing design documents, version metadata or the prior circuit prototype.

1. Start with `CIRCUIT-MAZE-IMPLEMENTATION-SPEC.md`.
2. Review `maze-initial-layout.svg` (developer reference; open in a browser).
3. Use `circuit-maze-layout.json` as the authoritative geometry. Strip authoring-only solution information before bundling runtime data.
4. Run `python validate-maze.py` from this directory to reproduce the design checks. See `DESIGN-VALIDATION.txt` for the verified output.

The document proposes including the circuit maze alongside the existing v0.2.07 Drafting Floor milestone. It does not implement either. Board placement and the notebook relocation are proposed decisions, not previously approved content. The random generation is performed at authoring time; saved games share the same frozen reference layout. The package contains developer-only answer data and is not intended for distribution to students.

## Implementation status (v0.2.07)

The fixture is now installed in the Projection Room. The browser model excludes authoring-only fields; Python validation works both as a script and in a notebook with the JSON in its current working directory. Refer to ../DRAFTING-IMPLEMENTATION.md. The reference spec remains available as the design contract; final photo/animation work is deferred.
