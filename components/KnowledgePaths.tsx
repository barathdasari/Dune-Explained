"use client";
import { useState } from "react";
import Link from "next/link";
import { entityById } from "@/lib/entities";
const paths=[
{id:"spice",title:"Follow the spice",summary:"Trace how one substance connects a desert planet to commerce and interstellar movement.",ids:["arrakis","spice-melange","spacing-guild","choam","landsraad"],section:"power",sectionLabel:"See the imperial power map"},
{id:"prophecy",title:"Unpack the prophecy",summary:"Separate the Sisterhood’s long game, Fremen belief and Paul’s prescient experience.",ids:["bene-gesserit","missionaria-protectiva","lisan-al-gaib","kwisatz-haderach","paul-atreides"],section:"religion",sectionLabel:"Explore belief & prescience"},
{id:"desert",title:"Understand the desert",summary:"Move from Arrakis’s conditions to Fremen life and the organisms that shape the planet.",ids:["arrakis","fremen","sandworms","spice-melange"],section:"ecology",sectionLabel:"Explore the ecology model"},
{id:"dynasty",title:"Trace the Atreides",summary:"Connect family, House identity, political succession and the pressures around Paul.",ids:["duke-leto","jessica-atreides","paul-atreides","house-atreides","chani"],section:"dynasties",sectionLabel:"Open the dynastic explorer"}
];
export default function KnowledgePaths(){
 const [active,setActive]=useState(paths[0].id);
 const path=paths.find(p=>p.id===active)??paths[0];
 const entities=path.ids.map(entityById).filter(Boolean);
 return <div className="knowledge-paths">
  <div className="knowledge-tabs" role="tablist" aria-label="Choose a knowledge pathway">{paths.map(p=><button key={p.id} role="tab" aria-selected={active===p.id} className={active===p.id?"active":""} onClick={()=>setActive(p.id)}>{p.title}</button>)}</div>
  <div className="knowledge-route"><div className="knowledge-route-intro"><small>CONNECTED READING PATH</small><h3>{path.title}</h3><p>{path.summary}</p></div>
   <ol>{entities.map((entity,i)=><li key={entity!.id}><span>{String(i+1).padStart(2,"0")}</span><Link href={`/entity/${entity!.id}`}>{entity!.name} ↗</Link></li>)}</ol>
   <Link className="knowledge-section-link" href={`/#${path.section}`}>{path.sectionLabel} ↗</Link>
  </div>
  <p className="knowledge-note">These are editorial reading paths, not claims that every link represents a direct causal or formal relationship. Open any entry to see its typed relationship links and source status.</p>
 </div>;
}
