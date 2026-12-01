"use client";
import {useState} from "react";
type Props={src:string;alt:string;loading?:"eager"|"lazy";className?:string};
export default function FallbackImage({src,alt,loading="lazy",className}:Props){const [failed,setFailed]=useState(false);return <img src={failed?"https://placehold.co/1200x700/ddd2c0/57452f?text=ARRAKIS+ARCHIVE+PLATE":src} alt={alt} loading={loading} className={className} onError={()=>setFailed(true)}/>}
