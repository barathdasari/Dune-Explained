import fs from "node:fs";
const entities = JSON.parse(fs.readFileSync("data/entities.json", "utf8"));
const sources = JSON.parse(fs.readFileSync("data/sources.json", "utf8"));
const relationships = JSON.parse(fs.readFileSync("data/relationships.json", "utf8"));
const ids = new Set(entities.map((entity) => entity.id));
const sourceIds = new Set(sources.map((source) => source.id));
const errors = [];
for (const entity of entities) {
  if (!entity.id || !entity.name) errors.push("Entity missing id or name");
  for (const related of entity.related ?? []) if (!ids.has(related)) errors.push(`${entity.id}: unknown related entity ${related}`);
  for (const source of entity.sources ?? []) if (!sourceIds.has(source)) errors.push(`${entity.id}: unknown source ${source}`);
}
for (const edge of relationships) {
  if (!ids.has(edge.from)) errors.push(`Relationship has unknown source entity ${edge.from}`);
  if (!ids.has(edge.to)) errors.push(`Relationship has unknown target entity ${edge.to}`);
  for (const source of edge.sourceIds ?? []) if (!sourceIds.has(source)) errors.push(`Relationship ${edge.from}->${edge.to}: unknown source ${source}`);
  if (!edge.type) errors.push(`Relationship ${edge.from}->${edge.to}: missing type`);
}
if (new Set(entities.map((entity) => entity.id)).size !== entities.length) errors.push("Duplicate entity IDs");
if (new Set(sources.map((source) => source.id)).size !== sources.length) errors.push("Duplicate source IDs");
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`Validated ${entities.length} entities, ${relationships.length} typed relationships and ${sources.length} sources; all links resolve.`);
