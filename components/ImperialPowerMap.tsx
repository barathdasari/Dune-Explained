"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { entities, entityById } from "@/lib/entities";
import { relationships } from "@/lib/relationships";

const nodes = [
  { id:"shaddam-corrino", x:500, y:72, group:"throne" },
  { id:"house-corrino", x:500, y:190, group:"house" },
  { id:"landsraad", x:205, y:190, group:"institution" },
  { id:"choam", x:795, y:190, group:"institution" },
  { id:"house-atreides", x:205, y:365, group:"house" },
  { id:"house-harkonnen", x:500, y:365, group:"house" },
  { id:"sardaukar", x:795, y:365, group:"military" },
  { id:"spacing-guild", x:205, y:535, group:"institution" },
  { id:"spice-melange", x:500, y:535, group:"resource" },
  { id:"arrakis", x:795, y:535, group:"world" }
];
const edges = [
  { from:"shaddam-corrino", to:"house-corrino", label:"rules through" },
  { from:"house-corrino", to:"sardaukar", label:"commands" },
  { from:"shaddam-corrino", to:"landsraad", label:"political counterweight" },
  { from:"house-atreides", to:"landsraad", label:"represented among Houses" },
  { from:"house-harkonnen", to:"landsraad", label:"represented among Houses" },
  { from:"house-corrino", to:"landsraad", label:"represented among Houses" },
  { from:"house-atreides", to:"choam", label:"economic interests" },
  { from:"house-harkonnen", to:"choam", label:"economic interests" },
  { from:"house-corrino", to:"choam", label:"imperial interests" },
  { from:"spacing-guild", to:"spice-melange", label:"depends on" },
  { from:"spice-melange", to:"arrakis", label:"produced on" }
];
const palette: Record<string,string> = {
  throne:"#d9b46f", house:"#c9c4b5", institution:"#8fa7a0",
  military:"#bd8068", resource:"#d7bd7a", world:"#b8a17e"
};
export default function ImperialPowerMap() {
  const [selected,setSelected] = useState("shaddam-corrino");
  const [showLabels,setShowLabels] = useState(true);
  const activeEdges = useMemo(() => edges.filter((edge) => edge.from===selected || edge.to===selected),[selected]);
  const selectedEntity = entityById(selected);
  const linked = activeEdges.map((edge) => ({
    ...edge,
    otherId: edge.from===selected ? edge.to : edge.from,
    direction: edge.from===selected ? "outbound" : "inbound"
  }));
  const visibleNodes = nodes.filter((node) => entityById(node.id));
  return <div className="power-map-shell">
    <div className="map-toolbar"><span>POLITICAL SYSTEM / SELECT A NODE</span><button type="button" onClick={() => setShowLabels(!showLabels)}>{showLabels ? "Hide" : "Show"} relationship labels</button></div>
    <div className="power-map-scroll"><svg className="power-map" viewBox="0 0 1000 620" role="group" aria-label="Interactive conceptual map of imperial political and economic relationships">
      <defs><marker id="map-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z" fill="#bba16e"/></marker></defs>
      {edges.map((edge,index)=>{
        const a=nodes.find(n=>n.id===edge.from), b=nodes.find(n=>n.id===edge.to);
        if(!a||!b)return null;
        const active=edge.from===selected||edge.to===selected;
        const mx=(a.x+b.x)/2, my=(a.y+b.y)/2;
        return <g key={index} className={active?"map-edge active":"map-edge"}>
          <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} markerEnd="url(#map-arrow)"/>
          {showLabels && <text x={mx} y={my-7} textAnchor="middle">{edge.label}</text>}
        </g>;
      })}
      {visibleNodes.map((node)=>{
        const entity=entityById(node.id)!;
        const active=node.id===selected;
        return <g key={node.id} role="button" tabIndex={0} aria-label={entity.name} aria-pressed={active}
          className={active?"map-node selected":"map-node"} onClick={()=>setSelected(node.id)}
          onKeyDown={(event)=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();setSelected(node.id);}}}>
          <rect x={node.x-86} y={node.y-29} width="172" height="58" rx="3" style={{stroke:palette[node.group]}}/>
          <text x={node.x} y={node.y-2} textAnchor="middle" className="node-name">{entity.name}</text>
          <text x={node.x} y={node.y+15} textAnchor="middle" className="node-kind">{entity.kind.toUpperCase()}</text>
        </g>;
      })}
    </svg></div>
    <div className="map-legend">{Object.entries(palette).map(([group,color])=><span key={group}><i style={{background:color}}/>{group}</span>)}</div>
    <div className="map-detail">
      <div><small>SELECTED ENTITY</small><h3>{selectedEntity?.name}</h3><p>{selectedEntity?.subtitle}</p><Link href={`/entity/${selected}`}>Open full entry ↗</Link></div>
      <div><small>DIRECT CONNECTIONS · {linked.length}</small>{linked.length ? linked.map((edge,index)=><div className="map-connection" key={index}><span>{edge.direction==="outbound" ? `${edge.label} →` : `← ${edge.label}`}</span><b>{entityById(edge.otherId)?.name}</b></div>) : <p>No mapped connections yet.</p>}</div>
    </div>
    <p className="map-caveat">CONCEPTUAL MODEL · This is an editorial explanation of selected relationships, not a literal constitutional chart. Labels are simplified; every connection requires passage-level review before being treated as definitive.</p>
  </div>;
}