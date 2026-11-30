"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import terms from "@/data/glossary.json";

type Term = { id:string; title:string; category:string; plain:string; howItWorks:string; whyItMatters:string; filmContext:string; entityId:string; reviewStatus:string; order:number };
const entries = terms as Term[];
const categories = ["All", ...Array.from(new Set(entries.map((entry) => entry.category)))];

export default function GlossaryExplorer() {
 const [query,setQuery]=useState("");
 const [category,setCategory]=useState("All");
 const [expanded,setExpanded]=useState<string | null>(entries[0]?.id ?? null);
 const filtered=useMemo(()=>entries.filter((entry)=>(category==="All"||entry.category===category)&&[entry.title,entry.plain,entry.howItWorks,entry.whyItMatters,entry.filmContext].join(" ").toLowerCase().includes(query.toLowerCase())),[query,category]);
 return <div className="glossary-shell">
  <div className="glossary-controls"><label className="glossary-search"><span>⌕</span><input value={query} onChange={(event)=>setQuery(event.target.value)} placeholder="Search a term, object, faction or idea…" aria-label="Search glossary"/></label><div className="glossary-count">{filtered.length} OF {entries.length} TERMS</div></div>
  <div className="glossary-filters" role="group" aria-label="Filter glossary categories">{categories.map((item)=><button key={item} onClick={()=>setCategory(item)} className={category===item?"active":""}>{item}</button>)}</div>
  <div className="glossary-grid">{filtered.map((entry,index)=><article className={expanded===entry.id?"glossary-card expanded":"glossary-card"} key={entry.id}>
   <button className="glossary-card-trigger" onClick={()=>setExpanded(expanded===entry.id?null:entry.id)} aria-expanded={expanded===entry.id}>
    <span className="glossary-number">{String(entry.order).padStart(2,"0")}</span><span className="glossary-card-title"><small>{entry.category}</small><b>{entry.title}</b><em>{entry.plain}</em></span><span className="glossary-plus">{expanded===entry.id?"−":"+"}</span>
   </button>
   {expanded===entry.id&&<div className="glossary-detail"><h4>What it actually does</h4><p>{entry.howItWorks}</p><h4>Why it matters in Dune</h4><p>{entry.whyItMatters}</p><div className="glossary-meta"><span>FILM CONTEXT · {entry.filmContext}</span><Link href={`/entity/${entry.entityId}`}>Explore full entry ↗</Link></div></div>}
  </article>)}</div>
  {filtered.length===0&&<div className="glossary-empty">No matching terms. Try another word or category.</div>}
  <p className="glossary-note">Plain-language introductions are editorial summaries, not quotations. Film context identifies where the term is especially visible; details may differ between the films and Frank Herbert’s novels. All entries await precise edition and page review.</p>
 </div>;
}
