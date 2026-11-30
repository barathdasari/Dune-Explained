import claims from "@/data/claims.json";
export default function ClaimEvidence({ entityId }: { entityId: string }) {
 const records=claims.filter((item)=>item.entityId===entityId);
 if(!records.length)return <div className="claim-panel"><small>CLAIM-LEVEL EVIDENCE</small><p>No claim records have been drafted for this entry yet.</p></div>;
 return <section className="claim-panel"><header><small>CLAIM-LEVEL EVIDENCE · {records.length} RECORDS</small><p>These are proposed source mappings, not verified citations. Chapter and page locators remain blank until checked against a named edition.</p></header>
  {records.map((item)=><article className="claim-record" key={item.id}><p>{item.claim}</p><div className="claim-meta"><span>{item.continuity}</span><span>{item.sourceId}</span><span>{item.referenceStatus}</span></div><details><summary>What needs to be checked</summary><p>{item.verificationTarget}</p><p className="claim-empty">Edition, chapter, page and location: not yet supplied.</p></details></article>)}
 </section>;
}
