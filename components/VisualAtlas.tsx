"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { entityById } from "@/lib/entities";

type Node = { id:string; label:string; role:string; detail:string; entityIds:string[]; target?:string };
type Lane = { label:string; nodes:Node[] };
const models: {id:string;label:string;eyebrow:string;intro:string;lanes:Lane[];caveat:string}[] = [
{id:"power",label:"Imperial power",eyebrow:"POLITICAL ECONOMY",intro:"Power is distributed across institutions that depend on one another. No single node explains the whole Imperium.",lanes:[
{label:"The throne & Houses",nodes:[
{id:"emperor",label:"Padishah Emperor",role:"Imperial authority",detail:"The throne has military and dynastic power, but must manage the Great Houses and the balance of the Imperium.",entityIds:["shaddam-corrino","house-corrino"]},
{id:"great-houses",label:"Great Houses",role:"Territorial & military power",detail:"The Houses compete for status, wealth and influence. Their collective political weight constrains the throne.",entityIds:["house-atreides","house-harkonnen"]}]},
{label:"Institutions & leverage",nodes:[
{id:"landsraad",label:"Landsraad",role:"Collective political counterweight",detail:"The assembly of Great Houses matters to the balance of power; it is not a modern democratic parliament.",entityIds:["landsraad"]},
{id:"choam",label:"CHOAM",role:"Commercial system",detail:"Commercial access and wealth are sources of leverage. CHOAM is not interchangeable with the Guild or the throne.",entityIds:["choam"]},
{id:"guild",label:"Spacing Guild",role:"Interstellar transport",detail:"The Guild’s transport role gives it leverage across the Imperium and links its interests to spice availability.",entityIds:["spacing-guild"]}]},
{label:"The strategic bottleneck",nodes:[
{id:"arrakis",label:"Arrakis & melange",role:"Resource concentration",detail:"The known spice supply makes Arrakis a strategic bottleneck. Control of production, transport and political access are related but distinct.",entityIds:["arrakis","spice-melange"]},
{id:"sardaukar",label:"Sardaukar",role:"Imperial coercive force",detail:"The Emperor’s elite troops are a military instrument of the throne, not Harkonnen troops.",entityIds:["sardaukar"]}]}
],caveat:"Editorial systems map based on the first novel. It is a teaching model of dependencies, not a definitive constitutional chart or a claim that every relationship is equal."},
{id:"ecology",label:"Arrakis ecology",eyebrow:"DESERT SYSTEM",intro:"A cautious conceptual sequence for the relationship among water, sandtrout, spice and sandworms. Select a stage to see what the model says—and what it does not claim.",lanes:[
{label:"Planetary conditions",nodes:[
{id:"aridity",label:"Arid surface",role:"Environmental condition",detail:"The desert environment shapes life, movement and survival. Fremen water practices are cultural and practical responses, not a step in spice production.",entityIds:["arrakis","fremen"]},
{id:"water-cycle",label:"Water & sandtrout",role:"Subsurface ecology",detail:"The novels associate sandtrout with water sequestration. Avoid turning the account into a fully specified modern ecological mechanism.",entityIds:["arrakis"]}]},
{label:"Spice emergence",nodes:[
{id:"pre-spice",label:"Pre-spice mass",role:"Subsurface process",detail:"The novel describes a subsurface pre-spice mass and its relation to a spice blow. The exact causal chain should be checked against the chosen edition.",entityIds:["arrakis","spice-melange"]},
{id:"spice-blow",label:"Spice blow",role:"Surface event",detail:"A spice blow exposes melange-bearing material at the surface. Harvesting then becomes possible—and dangerous.",entityIds:["spice-melange","arrakis"]}]},
{label:"Life & human use",nodes:[
{id:"melange",label:"Melange",role:"Valuable substance",detail:"Spice has effects on human perception and longevity in the novels, and it underpins major political and transport dependencies.",entityIds:["spice-melange","spacing-guild"]},
{id:"worms",label:"Sandworms",role:"Defining desert life",detail:"Sandworms are integral to Arrakis and the spice narrative. The diagram deliberately avoids asserting a simplified one-way food chain.",entityIds:["sandworms","arrakis"]}]}
],caveat:"This is an interpretive teaching model, not a complete scientific food web. It deliberately separates Fremen water conservation from the biological sequence and flags details needing edition-specific verification."},
{id:"dynasty",label:"Atreides family",eyebrow:"KINSHIP & SUCCESSION",intro:"The first-novel family core is shown by default. Turn on the full-saga layer to reveal later-generation relationships and spoilers.",lanes:[
{label:"Parents",nodes:[
{id:"leto",label:"Duke Leto",role:"Father",detail:"Duke Leto is Paul’s father and head of House Atreides at the opening of Dune.",entityIds:["duke-leto","house-atreides"]},
{id:"jessica",label:"Lady Jessica",role:"Mother · Bene Gesserit",detail:"Jessica is Paul’s mother. Her choice to bear a son rather than follow the Sisterhood’s instruction is central to the first novel’s setup.",entityIds:["jessica-atreides","bene-gesserit"]}]},
{label:"Their child",nodes:[
{id:"paul",label:"Paul Atreides",role:"Son & heir",detail:"Paul is the child of Leto and Jessica. His political and religious significance should not be confused with a simple, fully controlled breeding outcome.",entityIds:["paul-atreides","kwisatz-haderach"]}]}
],caveat:"Kinship, political succession and the Bene Gesserit breeding programme are different relationship types. This diagram does not imply that the Sisterhood controlled every outcome."},
{id:"saga",label:"Six-book arc",eyebrow:"FRANK HERBERT CORE",intro:"The six original novels move from a succession crisis on Arrakis to questions about empire, memory, survival and humanity’s long future.",lanes:[
{label:"The original sequence",nodes:[
{id:"book1",label:"Dune",role:"1965 · Arrakis",detail:"A House takes stewardship of Arrakis; Paul’s survival draws him into Fremen society and the struggle over spice.",entityIds:["arrakis","paul-atreides"],target:"#chronology"},
{id:"book2",label:"Dune Messiah",role:"1969 · Consequences",detail:"The second novel examines the consequences of Paul’s rise and the political-religious order built around him.",entityIds:["paul-atreides"],target:"#chronology"},
{id:"book3",label:"Children of Dune",role:"1976 · Next generation",detail:"The story shifts toward the next generation and the pressures of inheritance, prescience and political design.",entityIds:["alia-atreides","leto-ii-atreides","ghanima-atreides"],target:"#chronology"},
{id:"book4",label:"God Emperor of Dune",role:"1981 · Deep time",detail:"The saga moves into a radically changed political and human landscape, examining power across an immense span of time.",entityIds:["leto-ii-atreides"],target:"#chronology"},
{id:"book5",label:"Heretics of Dune",role:"1984 · New powers",detail:"New institutions and forces emerge in the far-future Imperium. Keep this continuity anchored to Herbert’s fifth novel.",entityIds:["spacing-guild"],target:"#chronology"},
{id:"book6",label:"Chapterhouse: Dune",role:"1985 · Unfinished arc",detail:"The sixth novel continues the conflict and leaves major threads open; it is the final novel written by Frank Herbert.",entityIds:["bene-gesserit"],target:"#chronology"}]}],
caveat:"The timeline gives broad orientation, not a full plot synopsis. In-universe dates are not invented; use the chronology explorer for the relative anchors and publication dates."}
];
export default function VisualAtlas(){
 const [active,setActive]=useState("power");
 const [selected,setSelected]=useState("emperor");
 const [fullSaga,setFullSaga]=useState(false);
 const model=useMemo(()=>models.find(m=>m.id===active)??models[0],[active]);
 const visibleLanes=model.id==="dynasty"&&fullSaga?[...model.lanes,{label:"Later-generation layer · SPOILERS",nodes:[
 {id:"alia",label:"Alia Atreides",role:"Daughter of Leto & Jessica",detail:"Alia is Paul’s younger sister. Her later role is central to the next-generation story.",entityIds:["alia-atreides"]},
 {id:"twins",label:"Leto II & Ghanima",role:"Children of Paul & Chani",detail:"The twins belong to the later-generation arc explored in Children of Dune. This is a major spoiler beyond the films.",entityIds:["leto-ii-atreides","ghanima-atreides","chani","paul-atreides"]}
 ]}]:model.lanes;
 const nodes=visibleLanes.flatMap(l=>l.nodes);
 const current=nodes.find(n=>n.id===selected)??nodes[0];
 function choose(id:string){setActive(id);const next=models.find(m=>m.id===id);setSelected(next?.lanes[0]?.nodes[0]?.id??"");}
 return <div className="visual-atlas">
  <div className="atlas-tabs" role="tablist" aria-label="Choose a visual explanation">{models.map(m=><button key={m.id} role="tab" aria-selected={active===m.id} className={active===m.id?"active":""} onClick={()=>choose(m.id)}>{m.label}</button>)}</div>
  <div className="atlas-heading"><small>{model.eyebrow}</small><p>{model.intro}</p></div>
  {model.id==="dynasty"&&<label className="atlas-spoiler"><input type="checkbox" checked={fullSaga} onChange={e=>{setFullSaga(e.target.checked);setSelected("paul");}}/> Reveal full-saga family spoilers</label>}
  <div className="atlas-lanes">{visibleLanes.map((lane,i)=><section className="atlas-lane" key={lane.label}><h4>{lane.label}</h4><div className="atlas-nodes">{lane.nodes.map((node,j)=><div className="atlas-node-wrap" key={node.id}><button className={current.id===node.id?"atlas-node selected":"atlas-node"} onClick={()=>setSelected(node.id)} aria-pressed={current.id===node.id}><small>{node.role}</small><b>{node.label}</b><span>Inspect ↗</span></button>{j<lane.nodes.length-1&&<span className="atlas-connector" aria-hidden="true">↔</span>}</div>)}</div></section>)}</div>
  {current&&<article className="atlas-detail"><div><small>SELECTED NODE · {current.role.toUpperCase()}</small><h3>{current.label}</h3><p>{current.detail}</p></div><div className="atlas-detail-links">{current.entityIds.map(id=>{const e=entityById(id);return e?<Link key={id} href={`/entity/${id}`}>{e.name} ↗</Link>:null})}{current.target&&<Link href={current.target}>Open chronology explorer ↗</Link>}</div></article>}
  <p className="atlas-caveat">{model.caveat}</p>
 </div>;
}
