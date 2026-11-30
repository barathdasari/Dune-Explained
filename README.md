# Dune Encyclopedia

A source-conscious, interconnected guide to the Dune universe.

## Development
- Node.js 20+
- `npm install`
- `npm run dev`
- Open http://localhost:3000

## Current scope
This branch introduces a Next.js App Router foundation alongside the original `index.html`, which is intentionally preserved.

The starter catalogue contains 28 records across characters, Houses, institutions, a planet, a substance, a people, and a species. It includes 48 typed relationships, an interactive imperial power map, a layered dynastic explorer, entity search, and type filters.

## Editorial rules
- Initial core continuity: Frank Herbert's six novels.
- Expanded novels and screen adaptations must be separately labelled.
- Starter records are not fully audited; all need precise edition/page citations.
- Diagrams must distinguish textual facts from conceptual reconstructions.
- Do not use copyrighted film stills or book illustrations without permission.

## Validation
- `npm run validate` checks entity IDs, typed relationship endpoints, source references, duplicate relationships, and review metadata.
- GitHub Actions runs data validation and a Next.js production build on pushes to this feature branch and pull requests to `main`.

## Next
Add claim-level edition and page evidence; complete the family and succession records; then cover technology, ecology, religion, and chronology with continuity-aware visualizations.
