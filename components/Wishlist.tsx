"use client";
import Link from "next/link";
import {Heart,ArrowRight} from "lucide-react";
import {useStore} from "@/lib/store";
import {products} from "@/lib/products";
import ProductCard from "./ProductCard";
export default function Wishlist(){const wishlist=useStore(s=>s.wishlist),hydrated=useStore(s=>s.hydrated);const saved=products.filter(x=>wishlist.includes(x.id));return <div className="wrap page-space"><div className="section-heading"><div><div className="eyebrow">YOUR FAVORITES</div><h1>Your <em>wishlist.</em></h1><p>{saved.length} saved beauty item{saved.length===1?"":"s"}</p></div><Link className="text-link" href="/collection">Explore collection <ArrowRight size={18}/></Link></div>{!hydrated?<div className="empty-state">Loading wishlist…</div>:saved.length?<div className="products-grid">{saved.map(p=><ProductCard key={p.id} p={p}/>)}</div>:<div className="empty-state"><Heart size={45}/><h2>Save what you love.</h2><p>Tap the heart on a product to keep it here.</p><Link className="button primary" href="/collection">Discover products</Link></div>}</div>}
