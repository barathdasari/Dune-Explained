# Content model

## Entity types
The data catalogue should grow to cover planets, locations, people, Houses, organizations, species, technologies, substances, institutions, events, beliefs, and concepts.

## Current entity fields
- `id`: stable URL-safe identifier.
- `name`, `kind`, `subtitle`, `summary`: editorial presentation.
- `continuity`: source continuity label.
- `status`: editorial review state.
- `sections`: explanatory sections.
- `related`: IDs of linked entities.
- `sources`: IDs from `data/sources.json`.

## Planned claim-level evidence
Move toward claim records rather than treating a whole page as one undifferentiated fact set:
```json
{
  "text": "A narrowly stated factual claim",
  "continuity": "Frank Herbert core",
  "sourceId": "FH-DUNE-1965",
  "edition": "Edition details to be supplied",
  "chapter": "Chapter reference",
  "page": "Page or location",
  "evidenceNote": "What the cited passage supports",
  "reviewStatus": "needs-review"
}
```

## Relationship model
Relationships should become typed and directional (for example, `inhabits`, `controls`, `depends-on`, `founded-by`). Each relationship should be independently sourceable. Avoid implying causality from a simple visual connection.
