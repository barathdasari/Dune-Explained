import fs from "node:fs";
const entities = JSON.parse(fs.readFileSync("data/entities.json", "utf8"));
const sources = JSON.parse(fs.readFileSync("data/sources.json", "utf8"));
const relationships = JSON.parse(fs.readFileSync("data/relationships.json", "utf8"));
const timeline = JSON.parse(fs.readFileSync("data/timeline.json", "utf8"));
const ecology = JSON.parse(fs.readFileSync("data/ecology.json", "utf8"));
const technology = JSON.parse(fs.readFileSync("data/technology.json", "utf8"));
const religion = JSON.parse(fs.readFileSync("data/religion.json", "utf8"));
const movieGuide = JSON.parse(fs.readFileSync("data/movie-guide.json", "utf8"));
const glossary = JSON.parse(fs.readFileSync("data/glossary.json", "utf8"));
const players = JSON.parse(fs.readFileSync("data/players.json", "utf8"));
const adaptationComparisons = JSON.parse(fs.readFileSync("data/adaptation-comparisons.json", "utf8"));
const claims = JSON.parse(fs.readFileSync("data/claims.json", "utf8"));
const editions = JSON.parse(fs.readFileSync("data/editions.json", "utf8"));
const ids = new Set(entities.map((entity) => entity.id));
const sourceIds = new Set(sources.map((source) => source.id));
const errors = [];
for (const entity of entities) {
  if (!entity.id || !entity.name) errors.push("Entity missing id or name");
  for (const related of entity.related ?? []) if (!ids.has(related)) errors.push(`${entity.id}: unknown related entity ${related}`);
  for (const source of entity.sources ?? []) if (!sourceIds.has(source)) errors.push(`${entity.id}: unknown source ${source}`);
}
const relationshipKeys = new Set();
for (const edge of relationships) {
  const key = `${edge.from}|${edge.type}|${edge.to}`;
  if (relationshipKeys.has(key)) errors.push(`Duplicate relationship ${key}`);
  relationshipKeys.add(key);
  if (!edge.continuity || !edge.reviewStatus || !Array.isArray(edge.sourceIds)) errors.push(`Relationship ${key}: missing continuity, reviewStatus or sourceIds`);
  if (!ids.has(edge.from)) errors.push(`Relationship has unknown source entity ${edge.from}`);
  if (!ids.has(edge.to)) errors.push(`Relationship has unknown target entity ${edge.to}`);
  for (const source of edge.sourceIds ?? []) if (!sourceIds.has(source)) errors.push(`Relationship ${edge.from}->${edge.to}: unknown source ${source}`);
  if (!edge.type) errors.push(`Relationship ${edge.from}->${edge.to}: missing type`);
}
const timelineIds = new Set();
const timelineOrders = new Set();
for (const item of timeline) {
  if (!item.id || !item.novel || !item.order || !item.anchor) errors.push("Timeline item missing required identity or chronology fields");
  if (timelineIds.has(item.id)) errors.push(`Duplicate timeline ID ${item.id}`);
  if (timelineOrders.has(item.order)) errors.push(`Duplicate timeline order ${item.order}`);
  timelineIds.add(item.id); timelineOrders.add(item.order);
  if (!Array.isArray(item.sourceIds) || item.sourceIds.length === 0) errors.push(`Timeline item ${item.id}: missing sourceIds`);
  for (const source of item.sourceIds ?? []) if (!sourceIds.has(source)) errors.push(`Timeline item ${item.id}: unknown source ${source}`);
}
const ecologyIds = new Set();
const ecologyOrders = new Set();
for (const stage of ecology) {
  if (!stage.id || !stage.title || !stage.description || !stage.phase) errors.push("Ecology stage missing required identity or content");
  if (ecologyIds.has(stage.id)) errors.push(`Duplicate ecology stage ID ${stage.id}`);
  if (ecologyOrders.has(stage.step)) errors.push(`Duplicate ecology stage order ${stage.step}`);
  ecologyIds.add(stage.id); ecologyOrders.add(stage.step);
  if (!Array.isArray(stage.entityIds) || stage.entityIds.length === 0) errors.push(`Ecology stage ${stage.id}: missing entityIds`);
  for (const entityId of stage.entityIds ?? []) if (!ids.has(entityId)) errors.push(`Ecology stage ${stage.id}: unknown entity ${entityId}`);
  if (!Array.isArray(stage.sourceIds) || stage.sourceIds.length === 0) errors.push(`Ecology stage ${stage.id}: missing sourceIds`);
  for (const source of stage.sourceIds ?? []) if (!sourceIds.has(source)) errors.push(`Ecology stage ${stage.id}: unknown source ${source}`);
  if (!stage.evidenceType || !stage.reviewStatus) errors.push(`Ecology stage ${stage.id}: missing evidence metadata`);
}
const technologyIds = new Set();
const technologyOrders = new Set();
for (const topic of technology) {
 if (!topic.id || !topic.title || !topic.description || !topic.category) errors.push("Technology topic missing required identity or content");
 if (technologyIds.has(topic.id)) errors.push(`Duplicate technology topic ID ${topic.id}`);
 if (technologyOrders.has(topic.order)) errors.push(`Duplicate technology topic order ${topic.order}`);
 technologyIds.add(topic.id); technologyOrders.add(topic.order);
 if (!Array.isArray(topic.entityIds) || topic.entityIds.length === 0) errors.push(`Technology topic ${topic.id}: missing entityIds`);
 for (const entityId of topic.entityIds ?? []) if (!ids.has(entityId)) errors.push(`Technology topic ${topic.id}: unknown entity ${entityId}`);
 if (!Array.isArray(topic.sourceIds) || topic.sourceIds.length === 0) errors.push(`Technology topic ${topic.id}: missing sourceIds`);
 for (const source of topic.sourceIds ?? []) if (!sourceIds.has(source)) errors.push(`Technology topic ${topic.id}: unknown source ${source}`);
 if (!Array.isArray(topic.claims) || topic.claims.length === 0 || !topic.caution) errors.push(`Technology topic ${topic.id}: missing claims or caution`);
}
const religionIds = new Set();
const religionOrders = new Set();
for (const topic of religion) {
 if (!topic.id || !topic.title || !topic.description || !topic.category) errors.push("Religion topic missing required identity or content");
 if (religionIds.has(topic.id)) errors.push(`Duplicate religion topic ID ${topic.id}`);
 if (religionOrders.has(topic.order)) errors.push(`Duplicate religion topic order ${topic.order}`);
 religionIds.add(topic.id); religionOrders.add(topic.order);
 if (!Array.isArray(topic.entityIds) || topic.entityIds.length === 0) errors.push(`Religion topic ${topic.id}: missing entityIds`);
 for (const entityId of topic.entityIds ?? []) if (!ids.has(entityId)) errors.push(`Religion topic ${topic.id}: unknown entity ${entityId}`);
 if (!Array.isArray(topic.sourceIds) || topic.sourceIds.length === 0) errors.push(`Religion topic ${topic.id}: missing sourceIds`);
 for (const source of topic.sourceIds ?? []) if (!sourceIds.has(source)) errors.push(`Religion topic ${topic.id}: unknown source ${source}`);
 if (!Array.isArray(topic.claims) || topic.claims.length === 0 || !topic.caution) errors.push(`Religion topic ${topic.id}: missing claims or caution`);
}
const glossaryIds = new Set();
const glossaryOrders = new Set();
for (const term of glossary) {
  if (!term.id || !term.title || !term.category || !term.plain || !term.howItWorks || !term.whyItMatters || !term.entityId) errors.push("Glossary term missing required fields");
  if (glossaryIds.has(term.id)) errors.push(`Duplicate glossary term ID ${term.id}`);
  if (glossaryOrders.has(term.order)) errors.push(`Duplicate glossary order ${term.order}`);
  glossaryIds.add(term.id); glossaryOrders.add(term.order);
  if (!ids.has(term.entityId)) errors.push(`Glossary term ${term.id}: unknown entity ${term.entityId}`);
  if (!Array.isArray(term.sourceIds) || term.sourceIds.length === 0) errors.push(`Glossary term ${term.id}: missing sourceIds`);
  for (const source of term.sourceIds ?? []) if (!sourceIds.has(source)) errors.push(`Glossary term ${term.id}: unknown source ${source}`);
  if (!term.reviewStatus) errors.push(`Glossary term ${term.id}: missing reviewStatus`);
}
if (glossary.length !== 25) errors.push(`Expected 25 glossary terms; found ${glossary.length}`);
const filmIds = new Set();
for (const film of movieGuide) {
  if (!film.id || !film.title || !film.year || !film.continuity || !film.intro) errors.push("Movie guide film missing required metadata");
  if (filmIds.has(film.id)) errors.push(`Duplicate movie guide film ID ${film.id}`);
  filmIds.add(film.id);
  if (!Array.isArray(film.scenes) || film.scenes.length === 0) errors.push(`Movie guide film ${film.id}: missing scenes`);
  const sceneIds = new Set();
  for (const scene of film.scenes ?? []) {
    if (!scene.id || !scene.title || !scene.meaning || !scene.lore || !scene.notice) errors.push(`Movie guide film ${film.id}: incomplete scene`);
    if (sceneIds.has(scene.id)) errors.push(`Movie guide film ${film.id}: duplicate scene ${scene.id}`);
    sceneIds.add(scene.id);
    if (scene.spoilerLevel > film.spoilerLevel) errors.push(`Movie guide scene ${scene.id}: spoiler level exceeds film boundary`);
    if (!Array.isArray(scene.relatedEntityIds) || scene.relatedEntityIds.length === 0) errors.push(`Movie guide scene ${scene.id}: missing relatedEntityIds`);
    for (const entityId of scene.relatedEntityIds ?? []) if (!ids.has(entityId)) errors.push(`Movie guide scene ${scene.id}: unknown related entity ${entityId}`);
    if (!scene.novelContext) errors.push(`Movie guide scene ${scene.id}: missing optional novel context copy`);
  }
}
if (movieGuide.length !== 2) errors.push(`Expected two initial film guides; found ${movieGuide.length}`);
if (religion.length !== 6) errors.push(`Expected six religion topics; found ${religion.length}`);
if (technology.length !== 6) errors.push(`Expected six technology topics; found ${technology.length}`);
if (ecology.length !== 6) errors.push(`Expected six Arrakis ecology stages; found ${ecology.length}`);
if (timeline.length !== 6) errors.push(`Expected six core-novel timeline items; found ${timeline.length}`);
if (new Set(entities.map((entity) => entity.id)).size !== entities.length) errors.push("Duplicate entity IDs");
if (new Set(sources.map((source) => source.id)).size !== sources.length) errors.push("Duplicate source IDs");

const playerIds = new Set();
for (const player of players) {
  if (!player.id || !player.entityId || !player.name || !player.kind || !player.position || !player.wants || !player.leverage || !player.pressure || !player.filmLens) errors.push("Player profile missing required fields");
  if (playerIds.has(player.id)) errors.push(`Duplicate player profile ID ${player.id}`);
  playerIds.add(player.id);
  if (!ids.has(player.entityId)) errors.push(`Player profile ${player.id}: unknown entity ${player.entityId}`);
  if (!Array.isArray(player.tensions) || player.tensions.length === 0) errors.push(`Player profile ${player.id}: missing tensions`);
  if (!Array.isArray(player.sourceIds) || player.sourceIds.length === 0) errors.push(`Player profile ${player.id}: missing sourceIds`);
  for (const source of player.sourceIds ?? []) if (!sourceIds.has(source)) errors.push(`Player profile ${player.id}: unknown source ${source}`);
  if (player.reviewStatus !== "Needs citation review") errors.push(`Player profile ${player.id}: review status must remain Needs citation review`);
}
if (players.length < 10) errors.push(`Expected at least 10 character and faction profiles; found ${players.length}`);


const adaptationIds = new Set();
for (const item of adaptationComparisons) {
  if (!item.id || !item.filmId || !item.filmTitle || !item.title || !item.dimension || !item.filmVersion || !item.novelVersion || !item.adaptationChoice || !item.whyItMatters) errors.push("Adaptation comparison missing required fields");
  if (adaptationIds.has(item.id)) errors.push(`Duplicate adaptation comparison ID ${item.id}`);
  adaptationIds.add(item.id);
  if (!["dune-2021","dune-part-two-2024"].includes(item.filmId)) errors.push(`Adaptation comparison ${item.id}: unknown film`);
  if (!Array.isArray(item.sourceIds) || item.sourceIds.length === 0) errors.push(`Adaptation comparison ${item.id}: missing sourceIds`);
  for (const source of item.sourceIds ?? []) if (!sourceIds.has(source)) errors.push(`Adaptation comparison ${item.id}: unknown source ${source}`);
  if (item.reviewStatus !== "Needs citation review") errors.push(`Adaptation comparison ${item.id}: review status must remain Needs citation review`);
}
for (const filmId of ["dune-2021","dune-part-two-2024"]) if (!adaptationComparisons.some(item => item.filmId === filmId)) errors.push(`Missing adaptation comparisons for ${filmId}`);


const editionIds = new Set();
const allowedFormats = new Set(["hardcover","paperback","ebook","audiobook","other"]);
for (const edition of editions) {
  if (!edition.id || !edition.sourceId || !edition.title || !edition.author || !edition.publisher || !edition.publicationYear || !edition.format || !edition.isbn || !edition.language) errors.push("Edition record missing required bibliographic fields");
  if (editionIds.has(edition.id)) errors.push(`Duplicate edition ID ${edition.id}`);
  editionIds.add(edition.id);
  if (!sourceIds.has(edition.sourceId)) errors.push(`Edition ${edition.id}: unknown source ${edition.sourceId}`);
  if (!allowedFormats.has(edition.format)) errors.push(`Edition ${edition.id}: unsupported format ${edition.format}`);
  if (!Number.isInteger(edition.publicationYear) || edition.publicationYear < 1) errors.push(`Edition ${edition.id}: invalid publication year`);
}
const claimIds = new Set();
for (const claim of claims) {
  if (!claim.id || !claim.entityId || !claim.claim || !claim.continuity || !claim.sourceId || !claim.verificationTarget) errors.push("Claim evidence record missing required fields");
  if (claimIds.has(claim.id)) errors.push(`Duplicate claim ID ${claim.id}`);
  claimIds.add(claim.id);
  if (!ids.has(claim.entityId)) errors.push(`Claim ${claim.id}: unknown entity ${claim.entityId}`);
  if (!sourceIds.has(claim.sourceId)) errors.push(`Claim ${claim.id}: unknown source ${claim.sourceId}`);
  if (claim.continuity !== "Frank Herbert core") errors.push(`Claim ${claim.id}: unsupported continuity label`);
  if (!["Locator needed","Locator entered — unverified","Verified"].includes(claim.referenceStatus)) errors.push(`Claim ${claim.id}: invalid referenceStatus`);
  if (!["Needs citation review","Verified"].includes(claim.reviewStatus)) errors.push(`Claim ${claim.id}: invalid reviewStatus`);
  if (claim.editionId !== null && !editionIds.has(claim.editionId)) errors.push(`Claim ${claim.id}: unknown edition ${claim.editionId}`);
  if (claim.referenceStatus === "Locator needed" && (claim.editionId || claim.chapter || claim.page || claim.location)) errors.push(`Claim ${claim.id}: locator fields exist but status is Locator needed`);
  if (claim.referenceStatus !== "Locator needed" && (!claim.editionId || !claim.chapter || (!claim.page && !claim.location))) errors.push(`Claim ${claim.id}: entered locator requires edition, chapter and page or digital location`);
  if (claim.referenceStatus === "Verified" && (claim.reviewStatus !== "Verified" || !claim.evidenceNote || !claim.reviewedBy || !/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(claim.reviewedAt ?? ""))) errors.push(`Claim ${claim.id}: verified evidence requires review status, evidence note, reviewer and ISO date`);
  if (claim.reviewStatus === "Verified" && claim.referenceStatus !== "Verified") errors.push(`Claim ${claim.id}: review status cannot be Verified without a verified locator`);
  for (const field of ["editionId","evidenceNote","reviewedBy","reviewedAt"]) if (!(field in claim)) errors.push(`Claim ${claim.id}: missing field ${field}`);
}
if (claims.length < 15) errors.push(`Expected at least 15 claim-level evidence records; found ${claims.length}`);

if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`Validated ${entities.length} entities, ${relationships.length} typed relationships, ${timeline.length} timeline items, ${ecology.length} ecology stages, ${technology.length} technology topics, ${religion.length} religion topics, ${movieGuide.length} film guides, ${glossary.length} glossary terms, ${players.length} player profiles, ${adaptationComparisons.length} adaptation comparisons, ${claims.length} claim records, ${editions.length} editions and ${sources.length} sources; all links resolve and records are unique.`);
