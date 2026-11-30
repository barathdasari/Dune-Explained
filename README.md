# Dune Encyclopedia

A source-conscious, interconnected guide to the Dune universe.

## Development
- Node.js 20+
- `npm install`
- `npm run dev`
- Open http://localhost:3000

## Current scope
This branch introduces a Next.js App Router foundation alongside the original `index.html`, which is intentionally preserved.

The starter catalogue contains 28 records across characters, Houses, institutions, a planet, a substance, a people, and a species. It includes 48 typed relationships, an interactive imperial power map, a four-layer dynastic explorer, a six-novel chronology with publication and in-universe views, a six-stage Arrakis ecology explainer, a six-topic technology and law guide, a six-topic religion and prescience guide, entity search, and type filters.

## Editorial rules
- Initial core continuity: Frank Herbert's six novels.
- Expanded novels and screen adaptations must be separately labelled.
- Starter records are not fully audited; all need precise edition/page citations.
- Diagrams must distinguish textual facts from conceptual reconstructions.
- Do not use copyrighted film stills or book illustrations without permission.

## Validation
- `npm run validate` checks entity IDs, typed relationship endpoints, source references, duplicate relationships, review metadata, and all six chronology records, six ecology stages, and six technology topics, and six religion topics, including entity and source links.
- GitHub Actions runs data validation and a Next.js production build on pushes to this feature branch and pull requests to `main`.

## Next
Add claim-level edition and page evidence; complete the family and succession records; then add edition-specific claim citations and cover technology, ecology, and religion with continuity-aware visualizations.
