import relationshipsJson from "@/data/relationships.json";
export type Relationship = {
  from: string; type: string; to: string; continuity: string;
  reviewStatus: string; sourceIds: string[];
};
export const relationships = relationshipsJson as Relationship[];
export const relationshipsFor = (id: string) => relationships
  .filter((edge) => edge.from === id || edge.to === id)
  .map((edge) => ({
    ...edge,
    direction: edge.from === id ? "outbound" as const : "inbound" as const,
    counterpartId: edge.from === id ? edge.to : edge.from
  }));
