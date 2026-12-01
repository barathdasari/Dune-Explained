import filmWikiJson from "@/data/film-wiki.json";
export type FilmWikiArticle = { slug:string; title:string; subtitle:string; type:string; category:string; continuity:string; year?:string; image:string; caption:string; lead:string; sections:[string,string][]; facts:[string,string][]; related:string[] };
export const filmWikiArticles = filmWikiJson as FilmWikiArticle[];
export const filmWikiBySlug = (slug:string) => filmWikiArticles.find((article)=>article.slug===slug);
export const filmWikiCategories = ["Films","Characters","Factions & organisations","Worlds & places","Technology & concepts"];
