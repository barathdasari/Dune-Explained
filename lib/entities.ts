import entitiesJson from "@/data/entities.json";
import sourcesJson from "@/data/sources.json";
export type Entity = {
  id: string; name: string; kind: string; subtitle: string; continuity: string;
  status: string; summary: string;
  sections: { heading: string; body: string }[];
  related: string[]; sources: string[];
};
export type Source = { id: string; author: string; title: string; year: number; continuity: string; type: string };
export const entities = entitiesJson as Entity[];
export const sources = sourcesJson as Source[];
export const entityById = (id: string) => entities.find((entry) => entry.id === id);
export const sourceById = (id: string) => sources.find((entry) => entry.id === id);
