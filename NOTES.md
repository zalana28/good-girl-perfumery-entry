# Notes

- Bounty: `u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13` — "Good Girl, Inspired: A Kitchen Perfumery Recipe" ($2 pot, deadline 2026-12-22T12:00Z).
- Kit downloaded to `~/workspace/makefun/good-girl-perfumery-kit.tar.gz` and unpacked to `~/workspace/makefun/good-girl-perfumery-kit/`; RULES.txt confirms: program (`main.ts`) writes one text to `/output/entry.txt`, gate is UTF-8, 1–1000 characters.
- Only the seven public notes are used as scent ingredients. Perfumer's alcohol is named only as the carrier/base, not as a scent note.
- Formula check: 0.30 + 0.25 + 0.50 + 0.35 + 0.50 + 0.40 + 0.70 = 3.00g concentrate; + 17.00g carrier = 20.00g total, i.e. 15% eau de parfum strength.
- Safety choices: cosmetic-grade materials only, sweet almond fragrance oil (explicitly never bitter-almond oil), 24h patch test, no ingestion, keep from eyes/broken skin/children/pets/flames.
- `main.ts` has a hard length guard (>1000 chars throws) and honours `OUTPUT_DIR`, defaulting to `/output`.
