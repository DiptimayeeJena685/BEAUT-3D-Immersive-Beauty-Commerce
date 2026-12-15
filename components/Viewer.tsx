"use client";
import dynamic from "next/dynamic";
import {Product} from "@/lib/products";
import Image from "next/image";
export type StudioTheme="warm"|"daylight"|"night";
const LiveViewer=dynamic(()=>import("./Scene"),{ssr:false,loading:()=> <div className="viewer-loader">Preparing the 3D studio…</div>});
export default function Viewer({product,hero=false,theme="warm"}:{product:Product;hero?:boolean;theme?:StudioTheme}){
 return <div className={`viewer ${hero?"hero-viewer":""}`} style={{"--product-color":product.color} as React.CSSProperties}><LiveViewer product={product} hero={hero} theme={theme}/><noscript><Image src={product.image} alt={product.name} fill sizes="50vw"/></noscript></div>
}
