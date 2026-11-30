import Link from "next/link";
import { notFound } from "next/navigation";
import { entities, entityById, sourceById } from "@/lib/entities";
export function generateStaticParams() { return entities.map((entry) => ({ id: entry.id })); }
export default async function EntityPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const entity = entityById(id);
  if (!entity) notFound();
  const related = entity.related.map(entityById).filter((item) => item !== undefined);
  const refs = entity.sources.map(sourceById).filter((item) => item !== undefined);
  return <main className="entity-page">
    <Link className="back" href="/">← Back to archive</Link>
    <header className="entity-header"><small>{entity.kind.toUpperCase()} / {entity.continuity.toUpperCase()}</small><h1>{entity.name}</h1><p>{entity.subtitle}</p><span className="review">{entity.status.toUpperCase()}</span></header>
    <div className="entity-layout"><article><p className="lead">{entity.summary}</p>
      {entity.sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2><p>{section.body}</p></section>)}
    </article><aside><div className="side-panel"><small>CONNECTED ENTRIES</small>{related.map((item) => <Link key={item.id} href={`/entity/${item.id}`}>{item.name} ↗</Link>)}</div>
      <div className="side-panel"><small>SOURCE REGISTER</small>{refs.map((source) => <p key={source.id}><b>{source.author}</b><i>{source.title}</i><span>{source.year} · {source.id}</span></p>)}<p className="muted">Bibliographic references only. Add edition-specific page citations before claims are marked verified.</p></div></aside></div>
  </main>;
}