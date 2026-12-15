"use client";
import Image from "next/image";
import Link from "next/link";
import {Heart,ShoppingBag,Box,Check,Eye,GitCompareArrows} from "lucide-react";
import {Product,money} from "@/lib/products";
import {useStore} from "@/lib/store";
import {useState} from "react";
import Modal from "./Modal";
export default function ProductCard({p}:{p:Product}){
 const liked=useStore(s=>s.wishlist.includes(p.id)),add=useStore(s=>s.add),toggle=useStore(s=>s.toggleWishlist),quantity=useStore(s=>s.cart.find(x=>x.id===p.id)?.quantity??0),compare=useStore(s=>s.compare),toggleCompare=useStore(s=>s.toggleCompare);
 const [quick,setQuick]=useState(false),[added,setAdded]=useState(false);
 const comparing=compare.includes(p.id);
 function addItem(){add(p.id);setAdded(true);setQuick(false);window.dispatchEvent(new Event("beaute:bag"))}
 return <><article className="product-card"><div className="card-media" style={{background:p.color}}>
 <Link href={`/studio/${p.id}`} className="product-image-link" aria-label={`Explore ${p.name} in 3D`}><Image src={p.image} alt={`Original 3D render of ${p.brand} ${p.name}`} fill sizes="(max-width: 600px) 45vw, (max-width: 1000px) 30vw, 23vw"/></Link>
 <button aria-label={liked?"Remove from wishlist":"Add to wishlist"} aria-pressed={liked} onClick={()=>toggle(p.id)} className={`floating-heart ${liked?"liked":""}`}><Heart size={19} fill={liked?"currentColor":"none"}/></button>
 <div className="card-media-actions"><Link href={`/studio/${p.id}`} className="three-pill"><Box size={15}/> View in 3D</Link><button className="quick-view" aria-label={`Quick view ${p.name}`} onClick={()=>setQuick(true)}><Eye size={17}/><span>Quick view</span></button></div>
 </div><div className="card-content"><div className="brand-label">{p.brand}</div><Link className="product-title" href={`/studio/${p.id}`}>{p.name}</Link><div className="product-subline">{p.category} · {p.size}</div><div className="product-bottom"><strong>{money(p.price)}</strong><button className="mini-bag" disabled={quantity>=10} aria-label={`Add ${p.name} to bag`} onClick={addItem}>{added?<Check size={19}/>:<ShoppingBag size={19}/>}</button></div><button className={`compare-button ${comparing?"selected":""}`} aria-pressed={comparing} disabled={!comparing&&compare.length>=3} onClick={()=>toggleCompare(p.id)}>{comparing?<Check size={15}/>:<GitCompareArrows size={15}/>} {comparing?"Added to comparison":compare.length>=3?"Comparison full":"Compare"}</button><span className="sr-only" role="status">{added?"Added to your bag":""}</span></div></article>
 <Modal title="Product preview" open={quick} onClose={()=>setQuick(false)}><div className="quick-grid"><div className="quick-image"><Image src={p.image} alt={p.name} fill sizes="320px"/></div><div className="quick-copy"><div className="eyebrow">{p.brand}</div><h2>{p.name}</h2><p>{p.subtitle} · {p.size}</p><strong className="quick-price">{money(p.price)}</strong><p>{p.description}</p><button className="button primary full" disabled={quantity>=10} onClick={addItem}><ShoppingBag size={18}/> {quantity>=10?"Bag limit reached":"Add to bag"}</button><Link href={`/studio/${p.id}`} className="button outline full" onClick={()=>setQuick(false)}><Box size={18}/> Open interactive 3D studio</Link><p className="fine-print">Original model · demo price</p></div></div></Modal></>;
}
