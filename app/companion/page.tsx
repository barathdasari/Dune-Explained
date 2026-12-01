import FirstTimeJourney from "@/components/FirstTimeJourney";
import VisualAtlas from "@/components/VisualAtlas";
import MovieCompanion from "@/components/MovieCompanion";
import KnowledgePaths from "@/components/KnowledgePaths";
import AdaptationExplorer from "@/components/AdaptationExplorer";
import GlossaryExplorer from "@/components/GlossaryExplorer";
import PlayerExplorer from "@/components/PlayerExplorer";
import ImperialPowerMap from "@/components/ImperialPowerMap";
import DynasticExplorer from "@/components/DynasticExplorer";
import TimelineExplorer from "@/components/TimelineExplorer";
import ArrakisEcology from "@/components/ArrakisEcology";
import TechnologyExplorer from "@/components/TechnologyExplorer";
import ReligionExplorer from "@/components/ReligionExplorer";
export default function CompanionPage(){return <main className="companion-page"><header className="companion-heading"><span className="eyebrow">DUNE EXPLAINED / FIELD GUIDES</span><h1>Explore the films.<br/><em>Go deeper.</em></h1><p>Interactive explainers and guided routes that complement the film-universe encyclopedia.</p><nav><a href="#start-here">First-time route</a><a href="#movies">Movie companion</a><a href="#visual-atlas">Visual atlas</a><a href="#adaptations">Film vs novel</a><a href="#glossary">Glossary</a></nav></header>
<section className="companion-section" id="start-here"><div className="section-head"><div><small>01 / FIRST-TIME VIEWER</small><h2>New to Dune? <em>Start here.</em></h2></div></div><FirstTimeJourney/></section>
<section className="companion-section" id="movies"><div className="section-head"><div><small>02 / THE FILMS, EXPLAINED</small><h2>Watch Dune. <em>Understand more.</em></h2></div></div><MovieCompanion/></section>
<section className="companion-section" id="visual-atlas"><div className="section-head"><div><small>03 / SEE THE SYSTEMS</small><h2>The universe, <em>mapped.</em></h2></div></div><VisualAtlas/></section>
<section className="companion-section" id="connections"><div className="section-head"><div><small>04 / FOLLOW CONNECTIONS</small><h2>One idea leads <em>to another.</em></h2></div></div><KnowledgePaths/></section>
<section className="companion-section" id="adaptations"><div className="section-head"><div><small>05 / FILM & TEXT</small><h2>One story. <em>Different choices.</em></h2></div></div><AdaptationExplorer/></section>
<section className="companion-section" id="glossary"><div className="section-head"><div><small>06 / THE LANGUAGE OF DUNE</small><h2>Decode the <em>universe.</em></h2></div></div><GlossaryExplorer/></section>
<section className="companion-section" id="players"><div className="section-head"><div><small>07 / MOTIVES & RIVALRIES</small><h2>Who wants <em>what?</em></h2></div></div><PlayerExplorer/></section>
<section className="companion-section" id="power"><div className="section-head"><div><small>08 / SYSTEMS OF POWER</small><h2>The imperial <em>balance.</em></h2></div></div><ImperialPowerMap/></section>
<section className="companion-section" id="dynasties"><div className="section-head"><div><small>09 / BLOODLINES & POWER</small><h2>Dynasties of the <em>Imperium.</em></h2></div></div><DynasticExplorer/></section>
<section className="companion-section" id="chronology"><div className="section-head"><div><small>10 / THE LONG ARC</small><h2>Six books. <em>Millennia.</em></h2></div></div><TimelineExplorer/></section>
<section className="companion-section" id="ecology"><div className="section-head"><div><small>11 / THE DESERT MACHINE</small><h2>Arrakis, <em>alive.</em></h2></div></div><ArrakisEcology/></section>
<section className="companion-section" id="technology"><div className="section-head"><div><small>12 / THE MACHINE TABOO</small><h2>Human minds. <em>Machine limits.</em></h2></div></div><TechnologyExplorer/></section>
<section className="companion-section" id="religion"><div className="section-head"><div><small>13 / BELIEF & POWER</small><h2>Prophecy. <em>Faith. Design.</em></h2></div></div><ReligionExplorer/></section></main>}
