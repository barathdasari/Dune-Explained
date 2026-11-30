"use client";
import { useState } from "react";
import Link from "next/link";
import topics from "@/data/technology.json";
import { entityById } from "@/lib/entities";
import sources from "@/data/sources.json";
type Topic=(typeof topics)[number];
export default function TechnologyExplorer(){
 const [selected,setSelected]=useState(0);
 const topic=topics[selected] as Topic;
 const related=topic.entityIds.map(id=>entityById(id)).filter(Boolean);
 const basis=topic.sourceIds.map(id=>sources.find(s=>s.id===id)).filter(Boolean);
 return <div className="technology-shell">
  <div className="technology-tabs" role="tablist" aria-label="Technology and law topics">
   {topics.map((item,i)=><button key={item.id} role="tab" aria-selected={selected===i} aria-controls="technology-detail" className={selected===i?"technology-tab active":"technology-tab"} onClick={()=>setSelected(i)}><i>{String(item.order).padStart(2,"0")}</i><b>{item.title}</b><small>{item.category}</small></button>)}
  </div>
  <article className="technology-detail" id="technology-detail" role="tabpanel">
   <header><div><small>{topic.category.toUpperCase()} / TOPIC {String(topic.order).padStart(2,"0")}</small><h3>{topic.title}</h3></div><span>NEEDS CITATION REVIEW</span></header>
   <p className="technology-lead">{topic.description}</p>
   <h4>What the novels support</h4><ul>{topic.claims.map((claim,i)=><li key={i}>{claim}</li>)}</ul>
   <div className="technology-caution"><b>Precision note</b><p>{topic.caution}</p></div>
   <div className="technology-links"><div><small>RELATED ENTRIES</small>{related.map(e=>e&&<Link key={e.id} href={`/entity/${e.id}`}>{e.name} ↗</Link>)}</div><div><small>TEXTUAL BASIS</small>{basis.map(s=>s&&<span key={s.id}>{s.author}, <i>{s.title}</i> ({s.year})</span>)}</div></div>
  </article>
  <p className="technology-footer">CONTINUITY · FRANK HERBERT CORE NOVELS · NO ADAPTATION OR EXPANDED-UNIVERSE DETAILS MERGED INTO THIS ACCOUNT</p>
 </div>;
}
