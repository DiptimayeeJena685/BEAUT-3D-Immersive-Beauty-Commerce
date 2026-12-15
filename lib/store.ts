"use client";
import {create} from "zustand";
import {persist} from "zustand/middleware";
import {CartLine,updateQuantity} from "./commerce";
import {getProduct} from "./products";
export type Order={id:string;createdAt:string;lines:CartLine[];subtotal:number;shipping:number;total:number};
type Store={cart:CartLine[];wishlist:string[];compare:string[];recent:string[];edit:string[];orders:Order[];profile:{name:string;email:string};hydrated:boolean;add:(id:string,quantity?:number)=>void;setQuantity:(id:string,quantity:number)=>void;toggleWishlist:(id:string)=>void;toggleCompare:(id:string)=>void;clearCompare:()=>void;remember:(id:string)=>void;setEdit:(ids:string[])=>void;completeOrder:(order:Order)=>void;saveProfile:(profile:{name:string;email:string})=>void;setHydrated:()=>void};
export const useStore=create<Store>()(persist((set)=>({
 cart:[],wishlist:[],compare:[],recent:[],edit:[],orders:[],profile:{name:"",email:""},hydrated:false,
 add:(id,quantity=1)=>set(s=>getProduct(id)?{cart:updateQuantity(s.cart,id,(s.cart.find(x=>x.id===id)?.quantity??0)+quantity)}:{}),
 setQuantity:(id,quantity)=>set(s=>getProduct(id)?{cart:updateQuantity(s.cart,id,quantity)}:{}),
 toggleWishlist:id=>set(s=>getProduct(id)?{wishlist:s.wishlist.includes(id)?s.wishlist.filter(x=>x!==id):[...s.wishlist,id]}:{}),
 toggleCompare:id=>set(s=>!getProduct(id)?{}:s.compare.includes(id)?{compare:s.compare.filter(x=>x!==id)}:s.compare.length<3?{compare:[...s.compare,id]}:{}),
 clearCompare:()=>set({compare:[]}),remember:id=>set(s=>getProduct(id)?{recent:[id,...s.recent.filter(x=>x!==id)].slice(0,4)}:{}),setEdit:ids=>set({edit:Array.from(new Set(ids.filter(id=>!!getProduct(id))))}),
 completeOrder:order=>set(s=>({cart:[],orders:[order,...s.orders]})),saveProfile:profile=>set({profile}),setHydrated:()=>set({hydrated:true})
}),{name:"beaute-3d-store-v1",skipHydration:true,partialize:s=>({cart:s.cart,wishlist:s.wishlist,compare:s.compare,recent:s.recent,edit:s.edit,orders:s.orders,profile:s.profile})}));
