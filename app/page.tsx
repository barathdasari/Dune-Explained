import Link from "next/link";
import { entities } from "@/lib/entities";
export default function Home() {
  return <main>
    <section className="hero"><div className="hero-kicker">A FIELD GUIDE TO THE IMPERIUM · CORE TEXT EDITION</div>
      <h1>THE KNOWN<br/><em>UNIVERSE.</em></h1>
      <p>A navigable, source-conscious guide to the people, worlds, systems, and ideas of Dune.</p>
      <a className="cta" href="#entries">Explore the archive ↘</a>
      <div className="hero-orb" aria-hidden="true"></div><small className="hero-note">IMPERIAL ARCHIVE / PUBLIC EDITION / FICTIONAL FRAME</small>
    </section>
    <section className="intro"><div><small>01 / ORIENT YOURSELF</small><h2>Start with the<br/><em>systems.</em></h2></div>
      <p>Dune is not just a story about a desert planet. It is a connected system of ecology, economics, religion, technology, and political power. This archive is designed to explain those connections—not simply list names. The first edition focuses on Frank Herbert's six novels; later novels and screen adaptations will be labelled separately.</p>
    </section>
    <section className="entries" id="entries"><div className="section-head"><div><small>02 / THE ENCYCLOPEDIA</small><h2>Foundational <em>entries.</em></h2></div><span>{entities.length} INITIAL RECORDS</span></div>
      <div className="cards">{entities.map((e) => <Link className="entry-card" href={`/entity/${e.id}`} key={e.id}>
        <small>{e.kind.toUpperCase()} · {e.continuity.toUpperCase()}</small><h3>{e.name}</h3><p>{e.subtitle}</p><b>Explore entry ↗</b>
      </Link>)}</div>
    </section>
    <section className="editorial" id="editorial"><div><small>03 / EDITORIAL STANDARD</small><h2>Clarity before<br/><em>certainty.</em></h2></div>
      <div><p>Every entry carries a continuity label and a review state. Repetition across fan wikis or adaptations is not sufficient evidence to mark a claim as verified.</p>
      <ul><li><b>Core text</b> — grounded in Frank Herbert's six novels.</li><li><b>Expanded continuity</b> — later licensed novels, kept distinct.</li><li><b>Adaptation</b> — film, television, and game interpretations.</li><li><b>Needs citation review</b> — awaiting precise textual support.</li></ul>
      <p className="muted">These starter records are scaffolding, not a fully audited reference. Page-level citations must be added before claims are promoted to verified.</p></div>
    </section>
  </main>;
}