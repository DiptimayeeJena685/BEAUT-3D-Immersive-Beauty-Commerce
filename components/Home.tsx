"use client";
import {useEffect,useRef,useState} from "react";
import gsap from "gsap";
import Link from "next/link";
import Image from "next/image";
import {Box,Move,ShoppingBag,Heart,GitCompareArrows,ChevronLeft,ChevronRight} from "lucide-react";
import {products,categories,money,getProduct,Product} from "@/lib/products";
import {useStore} from "@/lib/store";
import ProductCard from "./ProductCard";
import Viewer from "./Viewer";

export default function Home(){
 const root=useRef<HTMLDivElement>(null),[active,setActive]=useState(0),[category,setCategory]=useState("All");
 const recent=useStore(s=>s.recent);
 const selected=products[active],shown=(category==="All"?products:products.filter(p=>p.category===category)).slice(0,4);
 const recentProducts=recent.map(getProduct).filter((p):p is Product=>!!p);
 useEffect(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const ctx=gsap.context(()=>{gsap.from(".hero-copy > *",{opacity:0,y:22,duration:.7,stagger:.08,ease:"power2.out"});gsap.from(".hero-visual",{opacity:0,scale:.98,duration:.9,ease:"power2.out"})},root);return()=>ctx.revert()},[]);
 const change=(direction:number)=>setActive(x=>(x+direction+products.length)%products.length);
 return <div ref={root}>
 <section className="hero-luxury"><div className="hero wrap">
 <div className="hero-copy"><div className="eyebrow"><span/> THE ART OF BEAUTY</div><h1>Beauty beyond<br/><em>the surface.</em></h1><p>Step into a new dimension of luxury beauty. Rotate, zoom and discover iconic products in an immersive, interactive 3D atelier.</p><div className="hero-actions"><Link className="button primary" href="/collection">Explore the collection</Link><Link className="button outline" href={`/studio/${selected.id}`}><Box size={18}/> Enter 3D studio</Link></div>
 <div className="hero-details"><span><Move size={19}/> 360° exploration</span><span><Heart size={18}/> Save your favorites</span></div></div>
 <div className="hero-visual"><div className="hero-halo"/><div className="hero-platform"/><div className="studio-top"><span><span className="live-dot"/> INTERACTIVE 3D</span><span>{selected.category}</span></div><Viewer key={selected.id} product={selected} hero theme="warm"/>
 <div className="hero-product"><div className="hero-product-description"><span>{selected.brand}</span><strong>{selected.name}</strong><p>{money(selected.price)} <small>demo price</small></p></div><div className="hero-pager"><button aria-label="Previous featured product" onClick={()=>change(-1)}><ChevronLeft size={21}/></button><button aria-label="Next featured product" onClick={()=>change(1)}><ChevronRight size={21}/></button></div></div></div>
 </div></section>
 <div className="hero-selection"><div className="wrap hero-selection-row"><span>Explore in 3D</span><div className="hero-thumbnails">{products.map((p,i)=><button key={p.id} onClick={()=>setActive(i)} aria-pressed={active===i} aria-label={`Show ${p.name}`} className={active===i?"active":""}><span className="hero-thumb"><Image src={p.image} alt="" fill sizes="66px"/></span><span>{p.brand}</span></button>)}</div></div></div>
 <section className="benefit-bar"><div className="wrap benefit-inner"><span><Box size={22}/> Interactive product models</span><span><GitCompareArrows size={21}/> Side-by-side comparison</span><span><Heart size={21}/> Personal beauty edit</span><span><ShoppingBag size={22}/> Seamless demo shopping</span></div></section>
 <section className="wrap section featured-section"><div className="section-heading"><div><div className="eyebrow">THE CURATED COLLECTION</div><h2>Icons, <em>reimagined.</em></h2><p>Discover the exquisite details of your favorite beauty essentials.</p></div><Link className="button outline" href="/collection">Discover all products</Link></div><div className="category-tabs home-tabs" aria-label="Filter featured products">{["All",...categories].map(c=><button key={c} aria-pressed={category===c} className={category===c?"active":""} onClick={()=>setCategory(c)}>{c}</button>)}</div><div className="products-grid">{shown.map(p=><ProductCard key={p.id} p={p}/>)}</div></section>
 <section className="wrap editorial-section"><div className="editorial-photo"><Image src="/images/beauty-editorial.webp" alt="Original luxury beauty editorial portrait" fill sizes="(max-width: 800px) 100vw, 50vw"/></div><div className="editorial-copy"><p className="eyebrow">YOUR PERSONAL ATELIER</p><h2>Make beauty<br/><em>your own.</em></h2><p>Curate a collection that feels uniquely yours. Mix skincare, makeup, haircare and fragrance into a personal beauty edit, save it, and add your favorites to your bag in one step.</p><Link className="button primary" href="/beauty-edit">Build your beauty edit</Link></div></section>
 <section className="wrap section category-section"><div className="section-heading"><div><div className="eyebrow">DISCOVER BY CATEGORY</div><h2>Explore your <em>ritual.</em></h2></div></div><div className="category-grid">{categories.map(c=>{const p=products.find(p=>p.category===c)!;return <Link href={`/collection?category=${encodeURIComponent(c)}`} key={c} className="category-card"><div className="category-image"><Image src={p.image} alt={c} fill sizes="25vw"/></div><div><span>{c}</span><small>Explore collection</small></div></Link>})}</div></section>
 <section className="wrap compare-banner"><div><div className="eyebrow">THE BEAUTY DESK</div><h2>Find the perfect <em>match.</em></h2><p>Compare sizes, prices, product types and packaging details side by side.</p></div><Link href="/compare" className="button primary"><GitCompareArrows size={19}/> Compare products</Link></section>
 {recentProducts.length>0&&<section className="wrap section"><div className="section-heading"><div><h2>Recently <em>explored.</em></h2></div></div><div className="products-grid">{recentProducts.map(p=><ProductCard key={p.id} p={p}/>)}</div></section>}
 </div>
}
