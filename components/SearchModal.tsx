"use client";
import {useState,useEffect} from "react";
import {Search,Box} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Modal from "./Modal";
import {products,money} from "@/lib/products";
const normal=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
export default function SearchModal({open,onClose}:{open:boolean;onClose:()=>void}){
 const [query,setQuery]=useState("");
 useEffect(()=>{if(!open)setQuery("")},[open]);
 const list=products.filter(p=>normal([p.brand,p.name,p.category,p.subtitle].join(" ")).includes(normal(query.trim())));
 return <Modal title="Discover beauty" open={open} onClose={onClose}><div className="modal-search"><Search size={21}/><input autoFocus type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products, brands or categories" aria-label="Search all products"/></div><p className="modal-label" role="status">{query?list.length+" matching products":"Explore the collection"}</p><div className="search-results">{list.map(p=><Link href={`/studio/${p.id}`} className="search-result" key={p.id} onClick={onClose}><div className="small-product-image"><Image src={p.image} fill sizes="76px" alt={p.name}/></div><div className="search-info"><small>{p.brand}</small><strong>{p.name}</strong><span>{p.category} · {money(p.price)}</span></div><Box size={20}/></Link>)}</div>{!list.length&&<p className="search-empty">No products match. Try a brand such as Dior or Lancôme.</p>}</Modal>
}
