import EntryExplorer from "@/components/EntryExplorer";
import ImperialPowerMap from "@/components/ImperialPowerMap";
import DynasticExplorer from "@/components/DynasticExplorer";
import TimelineExplorer from "@/components/TimelineExplorer";
import ArrakisEcology from "@/components/ArrakisEcology";
import TechnologyExplorer from "@/components/TechnologyExplorer";
import ReligionExplorer from "@/components/ReligionExplorer";
import MovieCompanion from "@/components/MovieCompanion";
import GlossaryExplorer from "@/components/GlossaryExplorer";
import PlayerExplorer from "@/components/PlayerExplorer";
import AdaptationExplorer from "@/components/AdaptationExplorer";
import { entities } from "@/lib/entities";
import AudioAtmosphere from "@/components/AudioAtmosphere";
import VisualAtlas from "@/components/VisualAtlas";
import KnowledgePaths from "@/components/KnowledgePaths";
import FirstTimeJourney from "@/components/FirstTimeJourney";
export default function Home() {
  return <main>
    <section className="hero"><div className="hero-kicker">A FIELD GUIDE TO THE IMPERIUM · CORE TEXT EDITION</div>
      <h1>THE KNOWN<br/><em>UNIVERSE.</em></h1>
      <p>A navigable, source-conscious guide to the people, worlds, systems, and ideas of Dune.</p>
      <a className="cta" href="#start-here">Start your journey ↘</a>
      <div className="hero-orb" aria-hidden="true"></div><small className="hero-note">IMPERIAL ARCHIVE / PUBLIC EDITION / FICTIONAL FRAME</small>
    </section>
    <AudioAtmosphere />
    <section className="intro"><div><small>01 / ORIENT YOURSELF</small><h2>Start with the<br/><em>systems.</em></h2></div>
      <p>Dune is not just a story about a desert planet. It is a connected system of ecology, economics, religion, technology, and political power. This archive is designed to explain those connections—not simply list names. The first edition focuses on Frank Herbert's six novels; later novels and screen adaptations will be labelled separately.</p>
    </section>
    <section className="journey-section" id="start-here"><div className="section-head"><div><small>02 / YOUR FIRST JOURNEY</small><h2>New to Dune? <em>Start here.</em></h2></div><span>GUIDED VIEWER ROUTE</span></div><p className="journey-intro">A step-by-step companion for the films. No book knowledge required: learn the world in plain language, understand what matters in each moment and follow unfamiliar terms when you are ready.</p><FirstTimeJourney /></section>
    <section className="visual-atlas-section" id="visual-atlas"><div className="section-head"><div><small>03 / SEE THE SYSTEMS</small><h2>The universe, <em>mapped.</em></h2></div><span>INTERACTIVE VISUAL ATLAS</span></div><p className="visual-atlas-intro">Explore original diagrams that make the political, ecological, dynastic and historical systems easier to understand. Select a node to open its explanation and related encyclopedia entries.</p><VisualAtlas /></section>
    <section className="movie-section" id="movies"><div className="section-head"><div><small>04 / THE FILMS, EXPLAINED</small><h2>Watch Dune. <em>Understand more.</em></h2></div><span>MOVIE COMPANION</span></div><p className="movie-section-intro">A friendly guide to the 2021 and 2024 films: unpack scenes, decode unfamiliar terms and understand the political, ecological and religious ideas beneath the spectacle. Choose a film to keep explanations within its spoiler boundary.</p><MovieCompanion /></section>
    <section className="knowledge-section" id="connections"><div className="section-head"><div><small>05 / FOLLOW THE CONNECTIONS</small><h2>One idea leads <em>to another.</em></h2></div><span>CONNECTED READING PATHS</span></div><p className="knowledge-intro">Follow curated routes across people, institutions, places and ideas. Each step opens a full entry, where typed relationships reveal the next layer.</p><KnowledgePaths /></section>
    <section className="adapt-section" id="adaptations"><div className="section-head"><div><small>06 / FILM & TEXT</small><h2>One story. <em>Different choices.</em></h2></div><span>ADAPTATION COMPARISON</span></div><p className="adapt-intro">Compare Denis Villeneuve’s films with Frank Herbert’s original novel. See what changed in character, chronology, emphasis and structure—and why those choices matter.</p><AdaptationExplorer /></section>
    <section className="glossary-section" id="glossary"><div className="section-head"><div><small>07 / THE LANGUAGE OF DUNE</small><h2>Decode the <em>universe.</em></h2></div><span>25 PLAIN-LANGUAGE TERMS</span></div><p className="glossary-intro">New to Dune? Start here. Find out what the unfamiliar words, objects, organisations and abilities actually do—and why they matter to the story. Search or filter by topic.</p><GlossaryExplorer /></section>
    <section className="player-section" id="players"><div className="section-head"><div><small>08 / MOTIVES & RIVALRIES</small><h2>Who wants <em>what?</em></h2></div><span>CHARACTER & FACTION EXPLORER</span></div><p className="player-intro">Look beyond names and bloodlines. Explore the aims, sources of leverage, vulnerabilities, and competing interests of the people and institutions shaping the struggle for Arrakis.</p><PlayerExplorer /></section>
    <section className="power-section" id="power"><div className="section-head"><div><small>09 / SYSTEMS OF POWER</small><h2>The imperial <em>balance.</em></h2></div><span>INTERACTIVE MODEL</span></div><p className="power-intro">Explore the institutions and dependencies that shape political power in the Imperium. Select any node to inspect its documented connections.</p><ImperialPowerMap /></section>
    <section className="dynasty-section" id="dynasties"><div className="section-head"><div><small>10 / BLOODLINES & POWER</small><h2>Dynasties of the <em>Imperium.</em></h2></div><span>FOUR RELATIONSHIP LAYERS</span></div><p className="dynasty-intro">Trace family, marriage, succession and the Bene Gesserit breeding programme without confusing one with another.</p><DynasticExplorer /></section>
    <section className="timeline-section" id="chronology"><div className="section-head"><div><small>11 / THE LONG ARC</small><h2>Six books. <em>Millennia.</em></h2></div><span>CHRONOLOGY EXPLORER</span></div><p className="timeline-intro">Move through the original six novels in story order or compare their real-world publication dates. In-universe intervals are shown only where the novels provide a useful anchor.</p><TimelineExplorer /></section>
    <section className="ecology-section" id="ecology"><div className="section-head"><div><small>12 / THE DESERT MACHINE</small><h2>Arrakis, <em>alive.</em></h2></div><span>INTERACTIVE ECOLOGY MODEL</span></div><p className="ecology-intro">Follow the novel-grounded account of water, sandtrout, pre-spice mass, spice blows, melange, and Fremen adaptation. The sequence is deliberately cautious: it is an explanatory model, not a complete scientific food web.</p><ArrakisEcology /></section>
    <section className="technology-section" id="technology"><div className="section-head"><div><small>13 / THE MACHINE TABOO</small><h2>Human minds. <em>Machine limits.</em></h2></div><span>TECHNOLOGY & LAW EXPLORER</span></div><p className="technology-intro">Understand the Butlerian legacy, Mentats, shields, lasguns, and the Great Convention. These are distinct systems: a prohibition on thinking machines is not a ban on all technology, and a rule of warfare is not a religious taboo.</p><TechnologyExplorer /></section>
    <section className="religion-section" id="religion"><div className="section-head"><div><small>14 / BELIEF & POWER</small><h2>Prophecy. <em>Faith. Design.</em></h2></div><span>RELIGION & PRESCIENCE EXPLORER</span></div><p className="religion-intro">Separate the Bene Gesserit’s religious preparation from Fremen belief, the Kwisatz Haderach programme, and Paul’s prescient experience. They intersect in the story—but they are not the same thing.</p><ReligionExplorer /></section>
    <section className="entries" id="entries"><div className="section-head"><div><small>15 / THE ENCYCLOPEDIA</small><h2>Foundational <em>entries.</em></h2></div><span>{entities.length} INITIAL RECORDS</span></div>
      <EntryExplorer />
    </section>
    <section className="editorial" id="editorial"><div><small>16 / EDITORIAL STANDARD</small><h2>Clarity before<br/><em>certainty.</em></h2></div>
      <div><p>Every entry carries a continuity label and a review state. Repetition across fan wikis or adaptations is not sufficient evidence to mark a claim as verified.</p>
      <ul><li><b>Core text</b> — grounded in Frank Herbert's six novels.</li><li><b>Expanded continuity</b> — later licensed novels, kept distinct.</li><li><b>Adaptation</b> — film, television, and game interpretations.</li><li><b>Needs citation review</b> — awaiting precise textual support.</li></ul>
      <p className="muted">These starter records are scaffolding, not a fully audited reference. Page-level citations must be added before claims are promoted to verified.</p></div>
    </section>
  </main>;
}