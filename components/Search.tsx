"use client";
import { useMemo,useState } from "react";
import Link from "next/link";
import { filmWikiArticles } from "@/lib/film-wiki";
export default function Search(){const [query,setQuery]=useState("");const matches=useMemo(()=>{const q=query.trim().toLowerCase();return q?filmWikiArticles.filter(a=>[a.title,a.type,a.category,a.subtitle,a.lead].join(" ").toLowerCase().includes(q)).slice(0,7):[]},[query]);return <div className="search wiki-search"><label className="sr-only" htmlFor="archive-search">Search the film encyclopedia</label><input id="archive-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search characters, places, films…"/>{query&&<div className="search-results">{matches.length?matches.map(a=><Link key={a.slug} href={`/wiki/${a.slug}`} onClick={()=>setQuery("")}><span>{a.title}</span><small>{a.type}</small></Link>):<p>No matching film entry yet.</p>}</div>}</div>}
