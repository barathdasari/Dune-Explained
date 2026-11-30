"use client";
import { useState } from "react";
import Link from "next/link";
import topics from "@/data/religion.json";
import { entityById } from "@/lib/entities";
import sources from "@/data/sources.json";
type Topic=(typeof topics)[number];
export default function ReligionExplorer(){
 const [selected,setSelected]=useState(0);
 const topic=topics[selected] as Topic;
 const related=topic.entityIds.map(id=>entityById(id)).filter(Boolean);
 const basis=topic.sourceIds.map(id=>sources.find(s=>s.id===id)).filter(Boolean);
 return <div className="religion-shell">
  <div className="religion-tabs" role="tablist" aria-label="Religion and prophecy topics">
   {topics.map((item,i)=><button key={item.id} type="button" role="tab" aria-selected={selected===i} aria-controls="religion-detail" className={selected===i?"religion-tab active":"religion-tab"} onClick={()=>setSelected(i)}><i>{String(item.order).padStart(2,"0")}</i><b>{item.title}</b><small>{item.category}</small></button>)}
  </div>
  <article className="religion-detail" id="religion-detail" role="tabpanel">
   <header><div><small>{topic.category.toUpperCase()} / TOPIC {String(topic.order).padStart(2,"0")}</small><h3>{topic.title}</h3></div><span>NEEDS CITATION REVIEW</span></header>
   <p className="religion-lead">{topic.description}</p><h4>What the novels support</h4>
   <ul>{topic.claims.map((claim,i)=><li key={i}>{claim}</li>)}</ul>
   <div className="religion-caution"><b>Interpretive caution</b><p>{topic.caution}</p></div>
   <div className="religion-links"><div><small>RELATED ENTRIES</small>{related.map(e=>e&&<Link key={e.id} href={`/entity/${e.id}`}>{e.name} ↗</Link>)}</div><div><small>TEXTUAL BASIS</small>{basis.map(s=>s&&<span key={s.id}>{s.author}, <i>{s.title}</i> ({s.year})</span>)}</div></div>
  </article><p className="religion-footer">CONTINUITY · FRANK HERBERT CORE NOVELS · RELIGIOUS BELIEF, INSTITUTIONAL MANIPULATION, AND PRESCIENCE ARE KEPT DISTINCT</p>
 </div>;
}
