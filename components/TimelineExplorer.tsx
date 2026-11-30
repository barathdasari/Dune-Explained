"use client";
import { useState } from "react";
import Link from "next/link";
import timeline from "@/data/timeline.json";
import sources from "@/data/sources.json";

type Item=(typeof timeline)[number];
export default function TimelineExplorer(){
  const [selected,setSelected]=useState(0);
  const [view,setView]=useState<"story"|"publication">("story");
  const item=timeline[selected] as Item;
  const sourceList=item.sourceIds.map(id=>sources.find(s=>s.id===id)).filter(Boolean);
  return <div className="timeline-shell">
    <div className="timeline-toolbar">
      <div className="timeline-tabs" role="tablist" aria-label="Chronology view">
        <button type="button" role="tab" aria-selected={view==="story"} className={view==="story"?"timeline-tab active":"timeline-tab"} onClick={()=>setView("story")}>In-universe sequence</button>
        <button type="button" role="tab" aria-selected={view==="publication"} className={view==="publication"?"timeline-tab active":"timeline-tab"} onClick={()=>setView("publication")}>Publication order</button>
      </div>
      <span>{view==="story"?"FICTIONAL HISTORY":"REAL-WORLD PUBLICATION"}</span>
    </div>
    <div className="timeline-track" aria-label="Select a novel">
      {timeline.map((novel,index)=><button key={novel.id} type="button" className={selected===index?"timeline-stop active":"timeline-stop"} onClick={()=>setSelected(index)} aria-pressed={selected===index}>
        <i>{String(index+1).padStart(2,"0")}</i><b>{novel.novel}</b><small>{view==="publication"?novel.year:novel.anchor}</small>
      </button>)}
    </div>
    <article className="timeline-detail">
      <div className="timeline-detail-head"><div><small>VOLUME {String(item.order).padStart(2,"0")} / FRANK HERBERT CORE</small><h3>{item.novel}</h3></div><span>{view==="publication"?`PUBLISHED ${item.year}`:item.era}</span></div>
      <p className="timeline-anchor">{view==="publication"?`First published in ${item.year}.`:item.anchor}</p>
      <p>{item.description}</p>
      <h4>Major story movements</h4>
      <ol>{item.events.map((event,index)=><li key={index}>{event}</li>)}</ol>
      <div className="timeline-source"><small>TEXTUAL BASIS</small>{sourceList.map((source:any)=><span key={source.id}>{source.author}, <i>{source.title}</i> ({source.year})</span>)}</div>
      <p className="timeline-precision">{item.datePrecision}. These are broad chronology notes, not page-level citations; verify against the chosen edition before treating them as fully audited.</p>
      <Link href="/#entries">Return to the encyclopedia ↗</Link>
    </article>
    <p className="timeline-caveat">CHRONOLOGY RULE · Publication dates are real-world dates. In-universe anchors are relative to events in the novels. The diagram intentionally avoids assigning a single absolute calendar year to every volume.</p>
  </div>;
}