"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import guide from "@/data/movie-guide.json";
import { entityById } from "@/lib/entities";

type Scene = { id: string; title: string; moment: string; meaning: string; lore: string; notice: string; spoilerLevel: number; relatedEntityIds?: string[]; novelContext?: string };
type Film = { id: string; title: string; year: number; director: string; coverage: string; spoilerLevel: number; continuity: string; intro: string; watchFor: string[]; scenes: Scene[] };
const films = guide as Film[];

export default function MovieCompanion() {
  const [filmId, setFilmId] = useState(films[0].id);
  const [sceneId, setSceneId] = useState(films[0].scenes[0].id);
  const [contextMode, setContextMode] = useState<"film" | "novel">("film");
  const film = useMemo(() => films.find((item) => item.id === filmId) ?? films[0], [filmId]);
  const scene = film.scenes.find((item) => item.id === sceneId) ?? film.scenes[0];
  const related = (scene.relatedEntityIds ?? []).map(entityById).filter((entity) => entity !== undefined);
  function chooseFilm(id: string) {
    const next = films.find((item) => item.id === id) ?? films[0];
    setFilmId(id); setSceneId(next.scenes[0].id); setContextMode("film");
  }
  return <div className="movie-shell">
    <div className="movie-toolbar"><span>VIEWER MODE · SPOILERS LIMITED TO SELECTED FILM</span><span>FILM CONTINUITY</span></div>
    <div className="movie-film-picker" role="group" aria-label="Choose a film">
      {films.map((item) => <button key={item.id} className={film.id === item.id ? "movie-film active" : "movie-film"} onClick={() => chooseFilm(item.id)} aria-pressed={film.id === item.id}>
        <i>{String(item.year)}</i><b>{item.title}</b><small>{item.coverage} · {item.director}</small>
      </button>)}
    </div>
    <div className="movie-intro">
      <div><small>THE FILM, IN CONTEXT</small><h3>{film.title}</h3><p>{film.intro}</p></div>
      <aside><b>As you watch, notice</b><ul>{film.watchFor.map((item) => <li key={item}>{item}</li>)}</ul></aside>
    </div>
    <div className="movie-scene-heading"><div><small>SCENE BREAKDOWN</small><h4>What did that mean?</h4></div><span>{film.scenes.length} EXPLAINED MOMENTS</span></div>
    <div className="movie-scene-layout">
      <div className="movie-scene-list" role="list" aria-label="Scenes">
        {film.scenes.map((item, index) => <button key={item.id} className={scene.id === item.id ? "movie-scene active" : "movie-scene"} onClick={() => setSceneId(item.id)} aria-pressed={scene.id === item.id}>
          <i>{String(index + 1).padStart(2,"0")}</i><span>{item.title}</span><b>↗</b>
        </button>)}
      </div>
      <article className="movie-scene-detail">
        <small>SCENE {String(film.scenes.findIndex((item) => item.id === scene.id) + 1).padStart(2,"0")} / {film.title.toUpperCase()}</small>
        <h3>{scene.title}</h3>
        <p className="movie-moment">{scene.moment}</p>
        <h5>What is happening beneath the surface?</h5><p>{scene.meaning}</p>
        <h5>The Dune connection</h5><p>{scene.lore}</p>
        <div className="movie-notice"><b>WATCH FOR</b><p>{scene.notice}</p></div>
        <div className="movie-context-control" role="group" aria-label="Choose explanation depth">
          <span>EXPLANATION LENS</span>
          <button type="button" className={contextMode==="film"?"active":""} onClick={()=>setContextMode("film")} aria-pressed={contextMode==="film"}>Film only</button>
          <button type="button" className={contextMode==="novel"?"active":""} onClick={()=>setContextMode("novel")} aria-pressed={contextMode==="novel"}>Add novel context</button>
        </div>
        {contextMode==="novel" && <div className="movie-novel-context"><small>FRANK HERBERT · FIRST NOVEL CONTEXT</small><p>{scene.novelContext ?? "The novel develops this moment through a different balance of interior perspective and political context. Consult the adaptation comparison for a focused account of the changes."}</p><span>This view stays within the first novel; later-book revelations are not introduced.</span></div>}
        {related.length>0 && <div className="movie-related"><small>FOLLOW THE LORE</small><div>{related.map((entity)=><Link key={entity!.id} href={`/entity/${entity!.id}`}>{entity!.name} ↗</Link>)}</div></div>}
      </article>
    </div>
    <p className="movie-footnote">Adaptation guide, not a substitute for the films or novels. Scene explanations stay within the selected film’s boundary. Novel context is optional and explicitly labelled; it does not silently import later-book continuity.</p>
  </div>;
}
