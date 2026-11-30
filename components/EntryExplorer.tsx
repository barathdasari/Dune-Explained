"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { entities } from "@/lib/entities";

const filters = ["All", "Character", "House", "Organization", "Institution", "Planet", "People", "Species", "Substance", "Military force"];
export default function EntryExplorer() {
  const [active, setActive] = useState("All");
  const visible = useMemo(() => active === "All" ? entities : entities.filter((entry) => entry.kind === active), [active]);
  const counts = (kind: string) => kind === "All" ? entities.length : entities.filter((entry) => entry.kind === kind).length;
  return <div>
    <div className="filter-row" aria-label="Filter entries by type">
      {filters.filter((kind) => kind === "All" || counts(kind) > 0).map((kind) =>
        <button key={kind} type="button" className={active === kind ? "filter active" : "filter"} onClick={() => setActive(kind)}>
          {kind} <span>{counts(kind)}</span>
        </button>
      )}
    </div>
    <div className="cards">{visible.map((entry) => <Link className="entry-card" href={`/entity/${entry.id}`} key={entry.id}>
      <small>{entry.kind.toUpperCase()} · {entry.continuity.toUpperCase()}</small><h3>{entry.name}</h3><p>{entry.subtitle}</p><b>Explore entry ↗</b>
    </Link>)}</div>
    <p className="result-count">Showing {visible.length} of {entities.length} records · all entries currently require citation review</p>
  </div>;
}