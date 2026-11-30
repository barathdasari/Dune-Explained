"use client";
import { useState } from "react";
import Link from "next/link";
import stages from "@/data/ecology.json";
import { entityById } from "@/lib/entities";
import sources from "@/data/sources.json";

type Stage = (typeof stages)[number];
export default function ArrakisEcology() {
  const [selected,setSelected] = useState(0);
  const stage = stages[selected] as Stage;
  const linkedEntities = stage.entityIds.map(id => entityById(id)).filter(Boolean);
  const linkedSources = stage.sourceIds.map(id => sources.find(source => source.id === id)).filter(Boolean);
  return <div className="ecology-shell">
    <div className="ecology-toolbar"><span>ARRAKIS / ECOLOGICAL SEQUENCE</span><span>SELECT A STAGE TO EXPLORE</span></div>
    <div className="ecology-flow" role="tablist" aria-label="Arrakis ecology stages">
      {stages.map((item,index)=><button key={item.id} type="button" role="tab" aria-selected={selected===index} aria-controls="ecology-detail" className={selected===index?"ecology-step active":"ecology-step"} onClick={()=>setSelected(index)}>
        <i>{String(item.step).padStart(2,"0")}</i><b>{item.title}</b><small>{item.phase}</small>
      </button>)}
    </div>
    <article className="ecology-detail" id="ecology-detail" role="tabpanel">
      <div className="ecology-detail-head"><div><small>STAGE {String(stage.step).padStart(2,"0")} / {stage.evidenceType.toUpperCase()}</small><h3>{stage.title}</h3></div><span>{stage.reviewStatus}</span></div>
      <p>{stage.description}</p>
      <h4>What the model includes—and excludes</h4>
      <ul>{stage.details.map((detail,index)=><li key={index}>{detail}</li>)}</ul>
      <div className="ecology-links"><div><small>RELATED ENTRIES</small>{linkedEntities.map(entity=>entity&&<Link key={entity.id} href={`/entity/${entity.id}`}>{entity.name} ↗</Link>)}</div>
      <div><small>TEXTUAL BASIS</small>{linkedSources.map(source=>source&&<span key={source.id}>{source.author}, <i>{source.title}</i> ({source.year})</span>)}</div></div>
      <p className="ecology-precision">This is an interpretive teaching sequence assembled from the novels. It does not claim every stage is a fully specified scientific mechanism or that the diagram represents a complete ecological cycle.</p>
    </article>
    <p className="ecology-caveat">CANON & EVIDENCE · Frank Herbert core novels only. All stages remain marked for edition-specific citation review. Adaptation imagery and later expanded-universe explanations are not silently incorporated.</p>
  </div>;
}
