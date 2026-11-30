import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import Search from "@/components/Search";
export const metadata: Metadata = {
  title: "Dune Encyclopedia | A sourced guide to the Imperium",
  description: "An interconnected, source-conscious guide to the worlds, people, systems and ideas of Dune."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>
    <header className="topbar"><Link href="/" className="brand">DUNE <span>ENCYCLOPEDIA</span></Link>
      <nav className="desktop-nav"><a href="/#start-here">Start here</a><a href="/#visual-atlas">Visual atlas</a><a href="/#movies">Movie companion</a><a href="/#connections">Connected paths</a><a href="/#adaptations">Film vs novel</a><a href="/#glossary">Glossary</a><a href="/#players">Players</a><a href="/#power">Power map</a><a href="/#dynasties">Dynasties</a><a href="/#chronology">Chronology</a><a href="/#ecology">Ecology</a><a href="/#technology">Technology</a><a href="/#religion">Religion</a><a href="/#entries">Entries</a><a href="/evidence">Evidence register</a><a href="/#editorial">Editorial method</a></nav><details className="mobile-nav"><summary aria-label="Open site navigation">☰</summary><nav className="mobile-nav-panel"><a href="/#start-here">Start here</a><a href="/#visual-atlas">Visual atlas</a><a href="/#movies">Movie companion</a><a href="/#connections">Connected paths</a><a href="/#adaptations">Film vs novel</a><a href="/#glossary">Glossary</a><a href="/#players">Players</a><a href="/#power">Power map</a><a href="/#dynasties">Dynasties</a><a href="/#chronology">Chronology</a><a href="/#ecology">Ecology</a><a href="/#technology">Technology</a><a href="/#religion">Religion</a><a href="/#entries">Entries</a><a href="/evidence">Evidence register</a><a href="/#editorial">Editorial method</a></nav></details><Search />
    </header>
    {children}
    <footer className="footer"><b>DUNE ENCYCLOPEDIA</b><span>Independent reference project · Not affiliated with rights holders</span></footer>
  </body></html>;
}