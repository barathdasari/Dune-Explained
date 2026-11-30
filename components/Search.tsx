"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { entities } from "@/lib/entities";
export default function Search() {
  const [query, setQuery] = useState("");
  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? entities.filter((e) => [e.name,e.kind,e.subtitle,e.summary].join(" ").toLowerCase().includes(q)).slice(0,5) : [];
  }, [query]);
  return <div className="search"><label className="sr-only" htmlFor="archive-search">Search entries</label>
    <input id="archive-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the archive…" />
    {query && <div className="search-results">{matches.length ? matches.map((entry) => <Link key={entry.id} href={`/entity/${entry.id}`} onClick={() => setQuery("")}><span>{entry.name}</span><small>{entry.kind}</small></Link>) : <p>No matching entry yet.</p>}</div>}
  </div>;
}