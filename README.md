# Dune Encyclopedia

A source-conscious, interconnected guide to the Dune universe.

## Development
- Node.js 20+
- `npm install`
- `npm run dev`
- Open http://localhost:3000

## Current scope
This branch introduces a Next.js App Router foundation alongside the original `index.html`, which is intentionally preserved.

The starter catalogue contains 25 records across characters, Houses, institutions, a planet, a substance, a people, and a species. It includes a 36-edge typed relationship graph, entity search, and type filters.

## Editorial rules
- Initial core continuity: Frank Herbert's six novels.
- Expanded novels and screen adaptations must be separately labelled.
- Starter records are not fully audited; all need precise edition/page citations.
- Diagrams must distinguish textual facts from conceptual reconstructions.
- Do not use copyrighted film stills or book illustrations without permission.

## Validation
- `npm run validate` checks entity IDs, typed relationship endpoints, and source references.
- GitHub Actions runs data validation and a Next.js production build on pushes to this feature branch and pull requests to `main`.

## Next
Add claim-level edition and page evidence; expand Houses, characters, technologies, ecology, religion, and chronology; then build sourced visualizations and continuity-aware navigation.
