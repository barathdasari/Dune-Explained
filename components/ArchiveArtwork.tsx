import React from "react";
type Props={slug:string;title:string;className?:string};
const palettes:Record<string,[string,string,string]>={film:["#ddc7a2","#8d6041","#30251f"],place:["#e8d3a7","#b87943","#503728"],character:["#d9c8ac","#967657","#292725"],faction:["#d5c6ad","#a36b40","#302821"],concept:["#e9d9b8","#c18d4c","#49382a"]};
const characterShapes:Record<string,React.ReactNode>={
"paul-atreides":<><path d="M390 240 Q420 185 450 240 L470 430 L365 430Z"/><path d="M385 300 Q420 270 455 300 L480 560 L355 560Z"/><path d="M380 320 L300 560 L355 560 L410 390Z"/></>,
"chani":<><path d="M385 235 Q420 180 455 235 L470 300 L370 300Z"/><path d="M370 300 Q420 265 470 300 L485 560 L350 560Z"/><path d="M385 230 L355 285 L485 285 L455 230Z"/></>,
"jessica-atreides":<><path d="M380 220 Q420 170 460 220 L480 315 L360 315Z"/><path d="M365 300 Q420 275 475 300 L500 560 L340 560Z"/><path d="M355 240 Q420 170 485 240 L500 350 L340 350Z" opacity=".7"/></>,
"stilgar":<><path d="M375 240 Q420 190 465 240 L480 320 L360 320Z"/><path d="M360 305 Q420 270 480 305 L495 560 L345 560Z"/><path d="M360 260 L480 260 L460 300 L380 300Z"/></>,
"duke-leto":<><path d="M385 220 Q420 175 455 220 L470 285 L370 285Z"/><path d="M345 300 L495 300 L520 560 L320 560Z"/><path d="M420 300 L420 560" stroke="var(--art-light)" strokeWidth="5"/></>,
"shaddam-iv":<><path d="M385 210 L420 160 L455 210 L470 300 L370 300Z"/><path d="M350 300 L490 300 L520 560 L320 560Z"/><path d="M380 195 L420 145 L460 195" fill="none" stroke="var(--art-light)" strokeWidth="8"/></>,
"feyd-rautha":<><path d="M385 220 Q420 180 455 220 L470 285 L370 285Z"/><path d="M345 300 L495 300 L520 560 L320 560Z"/><path d="M375 325 L465 325 L450 560 L390 560Z"/></>,
"baron-harkonnen":<><path d="M350 230 Q420 150 490 230 L510 360 L330 360Z"/><path d="M320 350 Q420 280 520 350 L555 560 L285 560Z"/></>
};
const factionShapes:Record<string,React.ReactNode>={
fremen:<><circle cx="420" cy="235" r="52"/><path d="M420 300 L420 510 M350 355 L420 300 L490 355 M350 390 L490 390" fill="none" stroke="var(--art-dark)" strokeWidth="28"/><path d="M270 550 Q420 420 570 550" fill="none" stroke="var(--art-dark)" strokeWidth="28"/></>,
"house-atreides":<><path d="M420 180 L520 300 L470 500 L370 500 L320 300Z"/><path d="M420 240 L420 450 M355 330 L485 330" stroke="var(--art-light)" strokeWidth="18"/></>,
"house-harkonnen":<><path d="M300 230 L540 230 L510 500 L420 560 L330 500Z"/><path d="M355 300 L485 300 L465 430 L375 430Z" fill="var(--art-mid)"/></>,
"bene-gesserit":<><circle cx="420" cy="350" r="155" fill="none" stroke="var(--art-dark)" strokeWidth="24"/><circle cx="420" cy="350" r="95" fill="none" stroke="var(--art-mid)" strokeWidth="18"/><path d="M420 195 L420 505 M265 350 L575 350" stroke="var(--art-dark)" strokeWidth="12"/></>,
"spacing-guild":<><ellipse cx="420" cy="350" rx="210" ry="70" fill="none" stroke="var(--art-dark)" strokeWidth="28"/><ellipse cx="420" cy="350" rx="70" ry="210" fill="none" stroke="var(--art-mid)" strokeWidth="18" transform="rotate(45 420 350)"/><circle cx="420" cy="350" r="34"/></>,
sardaukar:<><path d="M420 190 L550 500 L420 455 L290 500Z"/><path d="M420 245 L420 450 M350 350 L490 350" stroke="var(--art-light)" strokeWidth="18"/></>
};
const conceptShapes:Record<string,React.ReactNode>={
"spice-melange":<><g>{Array.from({length:34},(_,i)=><circle key={i} cx={120+(i*137)%980} cy={240+(i*71)%270} r={5+(i%5)*3}/>)}</g><path d="M420 520 Q510 330 600 520 Q510 610 420 520Z" opacity=".7"/></>,
ornithopter:<><path d="M420 330 L620 330 L730 380 L520 400Z"/><path d="M500 340 L270 190 L450 365 L250 470 L520 400Z" opacity=".9"/><path d="M600 340 L840 170 L650 365 L880 460 L590 400Z" opacity=".9"/></>,
stillsuit:<><path d="M420 180 L490 250 L470 330 L560 560 L280 560 L370 330 L350 250Z"/><path d="M370 320 L470 320 M340 390 L500 390 M320 460 L520 460" stroke="var(--art-light)" strokeWidth="16"/><circle cx="420" cy="210" r="55" fill="var(--art-mid)"/></>
};
export default function ArchiveArtwork({slug,title,className}:Props){
 const kind=slug==="dune-2021"||slug==="dune-part-two"?"film":["arrakis","sandworms"].includes(slug)?"place":["paul-atreides","chani","jessica-atreides","stilgar","duke-leto","shaddam-iv","feyd-rautha","baron-harkonnen"].includes(slug)?"character":["fremen","house-atreides","house-harkonnen","bene-gesserit","spacing-guild","sardaukar"].includes(slug)?"faction":"concept";
 const [light,mid,dark]=palettes[kind];const label=title.toUpperCase();
 let subject:React.ReactNode;
 if(kind==="character")subject=<><circle cx="420" cy="230" r="44" fill={light} opacity=".7"/><g fill={slug==="baron-harkonnen"||slug==="feyd-rautha"?dark:mid}>{characterShapes[slug]}</g></>;
 else if(kind==="film"||slug==="arrakis")subject=<><path d="M0 420 Q140 350 250 420 T500 410 T840 390 T1200 420 V675 H0Z" fill={mid}/><path d="M0 520 Q170 430 330 500 T650 480 T950 490 T1200 450 V675 H0Z" fill={dark}/><circle cx={slug==="dune-part-two"?920:230} cy="180" r="65" fill={light} opacity=".85"/><circle cx={slug==="dune-part-two"?1010:310} cy="150" r="24" fill={mid}/><path d="M120 460 L280 240 L380 460 M780 455 L940 300 L1070 450" fill="none" stroke={dark} strokeWidth="15" opacity=".55"/></>;
 else if(slug==="sandworms")subject=<><path d="M0 480 Q250 360 500 470 T1200 450 V675 H0Z" fill={mid}/><path d="M180 530 Q300 340 460 400 Q560 440 650 350 Q770 230 890 320 Q970 380 1040 350" fill="none" stroke={dark} strokeWidth="90" strokeLinecap="round"/><path d="M180 500 Q300 310 460 370 Q560 410 650 320 Q770 200 890 290" fill="none" stroke={light} strokeWidth="12" strokeDasharray="18 24"/></>;
 else if(kind==="faction")subject=<g fill={slug==="fremen"?light:mid}>{factionShapes[slug]}</g>;
 else subject=<g fill={slug==="stillsuit"?dark:light}>{conceptShapes[slug]||<circle cx="420" cy="350" r="140" fill="none" stroke={dark} strokeWidth="25"/>}</g>;
 return <svg className={className} viewBox="0 0 1200 675" role="img" aria-label={title+" — original editorial illustration"} style={{display:"block",width:"100%",height:"100%"}}><defs><linearGradient id="archive-bg" x2="1" y2="1"><stop stopColor={light}/><stop offset="1" stopColor={mid}/></linearGradient><pattern id="archive-grain" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="3" cy="4" r="1" fill={dark} opacity=".12"/></pattern></defs><rect width="1200" height="675" fill="url(#archive-bg)"/><circle cx="850" cy="100" r="230" fill={light} opacity=".16"/><g style={{"--art-light":light,"--art-mid":mid,"--art-dark":dark} as React.CSSProperties}>{subject}</g><rect width="1200" height="675" fill="url(#archive-grain)"/><rect x="55" y="55" width="1090" height="565" fill="none" stroke={dark} strokeOpacity=".32" strokeWidth="2"/><text x="75" y="585" fill={dark} fontFamily="Arial,sans-serif" fontSize="25" letterSpacing="7">{label}</text><text x="75" y="625" fill={dark} fontFamily="Arial,sans-serif" fontSize="15" letterSpacing="3" opacity=".75">DUNE EXPLAINED · ORIGINAL EDITORIAL ART</text></svg>
}
