"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import comparisons from "@/data/adaptation-comparisons.json";
type Comparison=(typeof comparisons)[number];
const films=[{id:"dune-2021",label:"Dune (2021)"},{id:"dune-part-two-2024",label:"Dune: Part Two (2024)"}];
export default function AdaptationExplorer(){
 const [film,setFilm]=useState(films[0].id);
 const [selected,setSelected]=useState(comparisons[0]?.id??"");
 const visible=useMemo(()=>comparisons.filter(c=>c.filmId===film),[film]);
 const active=(visible.find(c=>c.id===selected)??visible[0]) as Comparison|undefined;
 return <div className="adapt-shell">
  <div className="adapt-films" role="tablist" aria-label="Choose film adaptation">{films.map(f=><button key={f.id} type="button" role="tab" aria-selected={film===f.id} className={film===f.id?"active":""} onClick={()=>{setFilm(f.id);const first=comparisons.find(c=>c.filmId===f.id);if(first)setSelected(first.id);}}>{f.label}<small>{comparisons.filter(c=>c.filmId===f.id).length} COMPARISONS</small></button>)}</div>
  <div className="adapt-layout"><nav className="adapt-list" aria-label="Adaptation differences">{visible.map((c,i)=><button type="button" key={c.id} onClick={()=>setSelected(c.id)} className={active?.id===c.id?"active":""} aria-pressed={active?.id===c.id}><small>{String(i+1).padStart(2,"0")} · {c.dimension}</small><b>{c.title}</b></button>)}</nav>
  {active?<article className="adapt-detail"><header><small>{active.filmTitle.toUpperCase()} / {active.dimension.toUpperCase()}</small><h3>{active.title}</h3><span>NEEDS CITATION REVIEW</span></header>
   <div className="adapt-columns"><section><small>IN THE FILM</small><p>{active.filmVersion}</p></section><section><small>IN FRANK HERBERT’S NOVEL</small><p>{active.novelVersion}</p></section></div>
   <section className="adapt-choice"><small>WHAT THE ADAPTATION CHANGES</small><p>{active.adaptationChoice}</p></section>
   <section className="adapt-significance"><small>WHY THE DIFFERENCE MATTERS</small><p>{active.whyItMatters}</p></section>
   <div className="adapt-footer"><Link href="/#movies">Return to scene companion ↗</Link><span>BASELINE · FRANK HERBERT’S ORIGINAL NOVELS</span></div>
  </article>:<div className="adapt-empty">No comparisons available for this film.</div>}</div>
  <p className="adapt-note">Comparison means a difference in emphasis, structure, characterisation or event order—not automatically a contradiction. Novel summaries refer to Frank Herbert’s original text; later novels and other screen continuities are outside this comparison. All records await precise edition and scene-level review.</p>
 </div>;
}
