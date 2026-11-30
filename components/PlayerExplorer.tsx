"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import players from "@/data/players.json";
type Player = (typeof players)[number];
const filters = ["All", ...Array.from(new Set(players.map((p) => p.kind)))];
export default function PlayerExplorer() {
 const [filter,setFilter]=useState("All");
 const [selected,setSelected]=useState(players[0]?.id ?? "");
 const visible=useMemo(()=>players.filter(p=>filter==="All"||p.kind===filter),[filter]);
 const active=(visible.find(p=>p.id===selected) ?? visible[0]) as Player | undefined;
 return <div className="player-shell">
  <div className="player-filters" role="group" aria-label="Filter characters and factions">{filters.map(f=><button key={f} type="button" className={filter===f?"active":""} onClick={()=>{setFilter(f);const first=players.find(p=>f==="All"||p.kind===f);if(first)setSelected(first.id);}}>{f}</button>)}</div>
  <div className="player-layout"><div className="player-list" aria-label="Characters and factions">{visible.map(p=><button key={p.id} type="button" className={active?.id===p.id?"player-choice active":"player-choice"} onClick={()=>setSelected(p.id)} aria-pressed={active?.id===p.id}><small>{p.kind.toUpperCase()}</small><b>{p.name}</b><span>{p.position}</span></button>)}</div>
  {active?<article className="player-detail"><header><div><small>{active.kind.toUpperCase()} / STRATEGIC PROFILE</small><h3>{active.name}</h3><p>{active.position}</p></div><span>NEEDS CITATION REVIEW</span></header>
   <div className="player-facts"><section><small>WHAT THEY WANT</small><p>{active.wants}</p></section><section><small>WHERE THEIR POWER COMES FROM</small><p>{active.leverage}</p></section><section><small>WHAT CAN UNDERMINE THEM</small><p>{active.pressure}</p></section></div>
   <div className="player-tensions"><div><small>POINTS OF TENSION</small><ul>{active.tensions.map(t=><li key={t}>{t}</li>)}</ul></div><div><small>FILM COMPANION LENS</small><p>{active.filmLens}</p></div></div>
   <Link className="player-entry-link" href={`/entity/${active.entityId}`}>Open full encyclopedia entry ↗</Link>
  </article>:<div className="player-empty">No profiles in this category.</div>}</div>
  <p className="player-note">These are interpretive strategic summaries, not direct quotations or definitive statements of private intent. Motivations shift across the story; read each profile in its stated context. Film portrayals are kept distinct from Frank Herbert’s novel continuity. All records need precise edition and page review.</p>
 </div>;
}
