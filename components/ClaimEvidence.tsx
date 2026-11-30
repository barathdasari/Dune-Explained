import claims from "@/data/claims.json";
import editions from "@/data/editions.json";
type Claim = { id:string; entityId:string; claim:string; continuity:string; sourceId:string; editionId:string|null; chapter:string|null; page:string|null; location:string|null; evidenceNote:string|null; verificationTarget:string; referenceStatus:string; reviewStatus:string };
type Edition = { id:string; title:string; publisher:string; publicationYear:number; format:string; isbn:string };
const recordsAll=claims as Claim[];
const editionById=new Map<string,Edition>((editions as Edition[]).map((item)=>[item.id,item]));
export default function ClaimEvidence({ entityId }: { entityId: string }) {
 const records=recordsAll.filter((item)=>item.entityId===entityId);
 if(!records.length)return <div className="claim-panel"><small>CLAIM-LEVEL EVIDENCE</small><p>No claim records have been drafted for this entry yet.</p></div>;
 return <section className="claim-panel"><header><small>CLAIM-LEVEL EVIDENCE · {records.length} RECORDS</small><p>Each statement is reviewed independently. A book-level source association is not a verified citation; verification requires an identified edition and a checked locator.</p></header>
  {records.map((item)=><article className="claim-record" key={item.id}><p>{item.claim}</p><div className="claim-meta"><span>{item.continuity}</span><span>{item.sourceId}</span><span>{item.reviewStatus}</span></div><details><summary>Evidence details</summary><p>{item.verificationTarget}</p><p>Edition: {item.editionId?(editionById.get(item.editionId)?.title??item.editionId):"Not registered"}</p><p>Chapter: {item.chapter??"Not supplied"} · Page: {item.page??"Not supplied"} · Digital location: {item.location??"Not supplied"}</p><p>{item.evidenceNote??"Evidence note not yet entered."}</p></details></article>)}
  <p className="claim-register-link"><a href="/evidence">Open the full evidence register →</a></p>
 </section>;
}
