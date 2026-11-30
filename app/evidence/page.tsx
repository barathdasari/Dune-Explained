import Link from "next/link";
import claims from "@/data/claims.json";
import editions from "@/data/editions.json";
import sources from "@/data/sources.json";
import entities from "@/data/entities.json";
export const metadata={title:"Evidence register | Dune Encyclopedia",description:"Claim-level source and edition evidence register."};
type Claim={id:string;entityId:string;claim:string;sourceId:string;continuity:string;editionId:string|null;chapter:string|null;page:string|null;location:string|null;evidenceNote:string|null;verificationTarget:string;reviewStatus:string;referenceStatus:string};
type Edition={id:string;title:string;author:string;publisher:string;publicationYear:number;format:string;isbn:string};
const claimRecords=claims as Claim[];
const editionRecords=editions as Edition[];
const entityById=new Map(entities.map((item)=>[item.id,item]));
const sourceById=new Map(sources.map((item)=>[item.id,item]));
const editionById=new Map(editionRecords.map((item)=>[item.id,item]));
export default function EvidencePage(){
 const verified=claimRecords.filter((item)=>item.reviewStatus==="Verified").length;
 const located=claimRecords.filter((item)=>item.referenceStatus==="Locator entered — unverified").length;
 return <main className="evidence-page">
  <Link className="back" href="/">← Back to archive</Link>
  <header className="entity-header"><small>RESEARCH WORKSPACE / SOURCING</small><h1>Evidence register</h1><p>Every factual statement should be traceable to a specific text and edition—not merely a book title.</p></header>
  <section className="evidence-summary"><div><b>{claimRecords.length}</b><span>Claims drafted</span></div><div><b>{editionRecords.length}</b><span>Registered editions</span></div><div><b>{located}</b><span>Locators entered</span></div><div><b>{verified}</b><span>Verified claims</span></div></section>
  <section className="edition-register"><div className="section-head"><div><small>EDITION CATALOGUE</small><h2>Registered editions</h2></div><span>{editionRecords.length} editions</span></div>
   {editionRecords.length===0?<div className="edition-empty"><b>No editions registered yet</b><p>This is intentional: the project must not guess which printing or format a page reference belongs to. Register the exact copy used, including ISBN, publisher, publication year and format, before entering page numbers.</p><p>Use <strong>data/editions.json</strong> and follow the field guide in <strong>docs/ADDING_EVIDENCE.md</strong>.</p></div>:<div className="edition-grid">{editionRecords.map((edition)=><article key={edition.id}><b>{edition.title}</b><p>{edition.author} · {edition.publisher} · {edition.publicationYear}</p><small>{edition.format} · ISBN {edition.isbn}</small></article>)}</div>}
  </section>
  <section className="claim-register"><div className="section-head"><div><small>CLAIM-BY-CLAIM REVIEW</small><h2>Open evidence tasks</h2></div><span>{claimRecords.length-verified} awaiting verification</span></div>
   {claimRecords.map((claim)=><article className="evidence-task" key={claim.id}><div className="evidence-task-top"><span>{claim.id}</span><span className={claim.reviewStatus==="Verified"?"evidence-verified":"evidence-pending"}>{claim.reviewStatus}</span></div><p>{claim.claim}</p><div className="evidence-task-meta"><Link href={`/entity/${claim.entityId}`}>{entityById.get(claim.entityId)?.name??claim.entityId}</Link><span>{sourceById.get(claim.sourceId)?.title??claim.sourceId}</span><span>{claim.continuity}</span></div><details><summary>Locator and review details</summary><dl><dt>Edition</dt><dd>{claim.editionId?(editionById.get(claim.editionId)?.title??claim.editionId):"Not registered"}</dd><dt>Chapter</dt><dd>{claim.chapter??"Not supplied"}</dd><dt>Page</dt><dd>{claim.page??"Not supplied"}</dd><dt>Digital location</dt><dd>{claim.location??"Not supplied"}</dd><dt>Evidence note</dt><dd>{claim.evidenceNote??"Not supplied"}</dd></dl><p>{claim.verificationTarget}</p></details></article>)}
  </section>
  <section className="evidence-workflow"><small>HOW TO COMPLETE A RECORD</small><ol><li>Identify the exact physical or digital edition used; register it once in data/editions.json.</li><li>Set the claim's editionId and enter the chapter plus page or stable ebook location.</li><li>Write a concise evidence note explaining what the cited passage establishes—and what it does not.</li><li>Change the locator state to Locator entered — unverified while awaiting a second check.</li><li>Only after checking the passage against that edition, set the review state to Verified.</li></ol><p>Changes are committed through the repository workflow. This page is a review dashboard, not a public form that silently edits source files.</p>
  </section>
 </main>;
}
