"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect,useState} from "react";
import {Heart,ShoppingBag,UserRound,Menu,X,Search,GitCompareArrows} from "lucide-react";
import {useStore} from "@/lib/store";
import SearchModal from "./SearchModal";
import BagDrawer from "./BagDrawer";
export function Shell({children}:{children:React.ReactNode}){
 const cart=useStore(s=>s.cart),wishlist=useStore(s=>s.wishlist),compare=useStore(s=>s.compare);
 const path=usePathname(),[menu,setMenu]=useState(false),[search,setSearch]=useState(false),[bag,setBag]=useState(false);
 useEffect(()=>{Promise.resolve(useStore.persist.rehydrate()).catch(()=>{}).finally(()=>useStore.getState().setHydrated())},[]);
 useEffect(()=>{setMenu(false);setSearch(false);setBag(false)},[path]);
 useEffect(()=>{const open=()=>setBag(true);window.addEventListener("beaute:bag",open);return()=>window.removeEventListener("beaute:bag",open)},[]);
 const links=[["/","Home"],["/collection","Collection"],["/studio/anr","3D Studio"],["/beauty-edit","Beauty Edit"],["/compare","Compare"]];
 return <><div className="announcement"><span>Luxury beauty, in a new dimension</span><span className="announce-right">Complimentary demo delivery over ₹5,000</span></div>
 <header className="header"><div className="nav wrap"><button className="icon mobile-menu" aria-label={menu?"Close menu":"Open menu"} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button><Link href="/" className="wordmark" aria-label="Beauté 3D home">BEAUTÉ<span> 3D</span><small>THE BEAUTY ATELIER</small></Link>
 <nav className={menu?"nav-links open":"nav-links"} aria-label="Main navigation">{links.map(([href,label])=><Link key={href} className={path===href||path===href+"/"||(href.includes("studio")&&path.startsWith("/studio"))?"active":""} href={href}>{label}{href==="/compare"&&compare.length>0&&<span className="nav-count">{compare.length}</span>}</Link>)}<Link href="/dashboard" className="mobile-account">My account</Link></nav>
 <div className="nav-actions"><button className="icon" onClick={()=>setSearch(true)} aria-label="Search"><Search size={21}/></button><Link className="icon" href="/wishlist" aria-label={`Wishlist, ${wishlist.length} items`}><Heart size={21}/>{wishlist.length>0&&<i>{wishlist.length}</i>}</Link><Link className="icon account" href="/dashboard" aria-label="Account"><UserRound size={20}/></Link><button className="icon" onClick={()=>setBag(true)} aria-label={`Shopping bag, ${cart.reduce((n,x)=>n+x.quantity,0)} items`}><ShoppingBag size={21}/>{cart.length>0&&<i>{cart.reduce((n,x)=>n+x.quantity,0)}</i>}</button></div></div></header>
 <main>{children}</main><footer className="footer"><div className="wrap footer-grid"><div><Link href="/" className="wordmark">BEAUTÉ<span> 3D</span><small>THE BEAUTY ATELIER</small></Link><p>Discover beauty in a new dimension.</p></div><div><h4>Explore</h4><Link href="/collection">The collection</Link><Link href="/studio/anr">3D product studio</Link><Link href="/beauty-edit">Build your beauty edit</Link><Link href="/compare">Compare products</Link></div><div><h4>Account</h4><Link href="/dashboard">Your dashboard</Link><Link href="/wishlist">Your wishlist</Link><Link href="/cart">Shopping bag</Link><Link href="/checkout">Demo checkout</Link></div><div><h4>About this project</h4><p>Independent portfolio experience. Trademarks belong to their owners. Original model interpretations; demo prices and orders only.</p></div></div><div className="wrap footer-bottom">© {new Date().getFullYear()} BEAUTÉ 3D. Portfolio demonstration.</div></footer>
 <SearchModal open={search} onClose={()=>setSearch(false)}/><BagDrawer open={bag} onClose={()=>setBag(false)}/>{compare.length>0&&!path.startsWith("/compare")&&<Link className="compare-dock" href="/compare"><GitCompareArrows size={19}/> Compare {compare.length} of 3</Link>}</>;
}
