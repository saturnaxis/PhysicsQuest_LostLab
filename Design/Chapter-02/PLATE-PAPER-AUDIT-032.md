# v0.2.32 — Chapter 2 plate and scrap legibility audit

User feedback: the Projection Plate's thin brown linework disappears into the brass grain; the torn edges of Vale's landing scrap cross the text and signature.

## Plaques
- Datum axis, bearing instrument, ordered arm: retain their exact SVG and loupe targets, place on smooth ivory enamel inset.
- Projection: colored, labeled A/B/C arrows and dashed R, explicitly schematic (not calibrated); original registration rails etching is separately intensified and placed within the same inset. No numeric data added.
- Shaft datum: high-contrast compass etching in the same inset.
- Plan-view displacement and elevation staff: both measurement diagrams receive the inset, preserving the live readings and original markers.
- Optical/reference, service access, support, transit and museum service plates: readable text on a polished brass field; no unnecessary drawing. Interactive reference ring and lock remain mechanical scenes.
- All plates keep their source text and original access requirements.

Asset-level contrast checks: projection palette on ivory has a minimum calculated contrast of 6.35:1 (range 6.35–12.11:1); brass title/body on its translucent field also tested. All geometry and rail labels remain independently readable.

## Paper
The torn-paper source is 1200×900; the inner rectangle x=180–1019, y=200–699 is entirely opaque (min alpha 251/255). Nine-slice border-image paints that center behind the actual content; the edges remain outside it and scale independently of text height. No fake rectangular paper backing. Both text and signature stay within the inner content box, without fixed height or clipping. Apply to all Chapter 2 rendered scraps: Vale's projection and area memoranda, landing and maintenance scraps, and generic scrap renderer. The two long illustrated scraps use stacked figures and wrap equations; the folded angular memorandum, gate and road margin notes, other folded notes, dockets and tags do not use a torn background.

Regression: scripts/audit-plate-paper.py tests alpha/contrast; tests/plate-paper.test.cjs tests source rendering and plate hooks; tests/plate_paper.py provides desktop, landscape and portrait browser verification once Chromium is available. No changes to navigation, calculations, checkpoints, audio or Chapter 4.
