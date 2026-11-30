# Adding editions and verifying claims

The evidence dashboard is available at /evidence. It is a read-only review surface: source data changes are committed to the repository, not written by an unauthenticated browser form.

## 1. Register the exact edition

Add one object to data/editions.json:

~~~json
{
  "id": "dune-format-publisher-year",
  "sourceId": "FH-DUNE-1965",
  "title": "Dune",
  "author": "Frank Herbert",
  "publisher": "Publisher exactly as printed",
  "publicationYear": 0,
  "editionStatement": null,
  "format": "paperback",
  "isbn": "ISBN-10 or ISBN-13 exactly as printed",
  "language": "English",
  "notes": "Optional notes about the copy"
}
~~~

Replace every example value. Do not register an edition from memory or infer its pagination from another printing. If the book does not state an edition number, leave editionStatement null. Valid formats: hardcover, paperback, ebook, audiobook, other.

## 2. Attach the edition to a claim

In data/claims.json, set editionId to the registered edition ID. Then enter:
- chapter: printed chapter title/number or section heading, as applicable;
- page: printed page label, including roman numerals if present; otherwise null;
- location: stable ebook location, chapter/percentage marker, or audiobook timestamp; otherwise null;
- evidenceNote: a short paraphrase of what the cited passage supports, not a copied passage.

At least one of page or location is required before a locator can be considered entered. Do not use a page number from a different edition.

## 3. Review states

- Locator needed: no edition-specific locator has been supplied.
- Locator entered — unverified: edition and locator are present, but the passage has not had a second check.
- Verified: the passage has been checked against the registered edition and the evidence note accurately describes its scope.

Set reviewStatus to Needs citation review until verification is complete. For a verified record, set it to Verified and supply reviewedBy and reviewedAt (ISO date). The validator rejects a verified claim without an edition, chapter, page or location, and evidence note.

## 4. Review discipline

A citation supports only the claim it actually establishes. Split compound statements into separate claims when one passage does not support every clause. Record ambiguity and counterevidence in the evidence note. Never mark a claim verified solely because the source title appears plausible.

Run npm run validate before committing. GitHub Actions runs the same checks and a production build.
