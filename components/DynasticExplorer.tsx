"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { entityById } from "@/lib/entities";
import { relationships } from "@/lib/relationships";

type Mode = "biological" | "partnership" | "succession" | "breeding";
const modes: {id:Mode; label:string; description:string; types:string[]}[] = [
  {id:"biological",label:"Biological family",description:"Parentage, siblings and extended family links.",types:["son-of","daughter-of","father-of","mother-of","twin-of","nephew-of","niece-of"]},
  {id:"partnership",label:"Marriage & partnership",description:"Personal partnerships and formal dynastic marriage are shown separately.",types:["partner-of","political-marriage-to","married-to","concubine-of"]},
  {id:"succession",label:"Political succession",description:"House leadership, heir designations and imperial rule—not biological descent.",types:["heir-of","heir-designate-of","leads","rules-through"]},
  {id:"breeding",label:"Bene Gesserit programme",description:"The Sisterhood's planned breeding relationships; these are not the same as known biological parentage.",types:["breeding-programme-involves","unexpected-outcome-of-breeding-programme","trains"]}
];
const positions: Record<string,{x:number;y:number}> = {
  "baron-harkonnen":{x:170,y:90},"feyd-rautha":{x:170,y:235},
  "jessica-atreides":{x:475,y:90},"duke-leto":{x:475,y:235},
  "paul-atreides":{x:475,y:390},"chani":{x:790,y:390},
  "alia-atreides":{x:475,y:570},"leto-ii-atreides":{x:700,y:570},
  "ghanima-atreides":{x:900,y:570},"shaddam-corrino":{x:140,y:420},
  "princess-irulan":{x:140,y:570},"house-atreides":{x:700,y:235},
  "house-harkonnen":{x:170,y:390},"house-corrino":{x:140,y:235},
  "bene-gesserit":{x:820,y:90}
};
const typeLabels: Record<string,string> = {
  "son-of":"son of","daughter-of":"daughter of","father-of":"father of","mother-of":"mother of",
  "twin-of":"twin of","nephew-of":"nephew of","niece-of":"niece of",
  "partner-of":"partner of","political-marriage-to":"political marriage to","married-to":"married to","concubine-of":"concubine of",
  "heir-of":"heir of","heir-designate-of":"heir-designate of","leads":"leads","rules-through":"rules through",
  "breeding-programme-involves":"breeding programme involves","unexpected-outcome-of-breeding-programme":"unexpected outcome of the programme","trains":"trains"
};
export default function DynasticExplorer(){
  const [mode,setMode]=useState<Mode>("biological");
  const [selected,setSelected]=useState("paul-atreides");
  const current=modes.find(m=>m.id===mode)!;
  const edges=useMemo(()=>relationships.filter(e=>current.types.includes(e.type)&&positions[e.from]&&positions[e.to]),[current]);
  const nodeIds=Array.from(new Set(edges.flatMap(e=>[e.from,e.to])));
  const visibleNodes=nodeIds.map(id=>({id,entity:entityById(id),point:positions[id]})).filter(n=>n.entity&&n.point);
  const selectedEntity=entityById(selected);
  const connections=edges.filter(e=>e.from===selected||e.to===selected);
  return <div className="dynasty-shell">
    <div className="dynasty-tabs" role="tablist" aria-label="Relationship type">
      {modes.map(m=><button key={m.id} type="button" role="tab" aria-selected={mode===m.id} className={mode===m.id?"dynasty-tab active":"dynasty-tab"} onClick={()=>{setMode(m.id);setSelected(m.id==="breeding"?"bene-gesserit":"paul-atreides");}}>{m.label}</button>)}
    </div>
    <p className="dynasty-description">{current.description}</p>
    <div className="dynasty-graph-scroll"><svg className="dynasty-graph" viewBox="0 0 1000 680" role="group" aria-label={current.label+" relationship diagram"}>
      <defs><marker id="dynasty-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z" fill="#c4a36a"/></marker></defs>
      {edges.map((edge,i)=>{
        const a=positions[edge.from],b=positions[edge.to];
        const mx=(a.x+b.x)/2,my=(a.y+b.y)/2;
        const active=edge.from===selected||edge.to===selected;
        return <g key={i} className={active?"dynasty-edge active":"dynasty-edge"}>
          <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} markerEnd="url(#dynasty-arrow)"/>
          <text x={mx} y={my-8} textAnchor="middle">{typeLabels[edge.type]||edge.type}</text>
        </g>;
      })}
      {visibleNodes.map(({id,entity,point})=><g key={id} role="button" tabIndex={0} aria-label={entity!.name} aria-pressed={selected===id}
        className={selected===id?"dynasty-node selected":"dynasty-node"} onClick={()=>setSelected(id)}
        onKeyDown={event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();setSelected(id);}}}>
        <rect x={point!.x-78} y={point!.y-25} width="156" height="50" rx="3"/>
        <text x={point!.x} y={point!.y+4} textAnchor="middle">{entity!.name}</text>
      </g>)}
    </svg></div>
    <div className="dynasty-detail">
      <div><small>SELECTED RECORD</small><h3>{selectedEntity?.name||"Select a node"}</h3><p>{selectedEntity?.subtitle}</p>{selectedEntity&&<Link href={`/entity/${selected}`}>Open encyclopedia entry ↗</Link>}</div>
      <div><small>VISIBLE RELATIONSHIPS · {connections.length}</small>{connections.length?connections.map((edge,i)=><div className="dynasty-connection" key={i}><span>{edge.from===selected?"OUTGOING":"INCOMING"}</span><b>{edge.from===selected?typeLabels[edge.type]:typeLabels[edge.type]} · {entityById(edge.from===selected?edge.to:edge.from)?.name}</b></div>):<p>No connection in this view. Choose another node or relationship layer.</p>}</div>
    </div>
    <p className="dynasty-caveat">EDITORIAL NOTE · This is a selective map of relationships represented in the current dataset, not a complete genealogy. All records remain marked for citation review. The breeding-programme layer represents institutional intent, not proof of parentage or genetic outcome.</p>
  </div>;
}