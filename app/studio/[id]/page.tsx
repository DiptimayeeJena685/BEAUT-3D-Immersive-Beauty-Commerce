import {notFound} from "next/navigation";
import {getProduct,products} from "@/lib/products";
import Studio from "@/components/Studio";
export function generateStaticParams(){return products.map(p=>({id:p.id}))}
export async function generateMetadata({params}:{params:Promise<{id:string}>}){const {id}=await params;return {title:getProduct(id)?.name??"Product studio"}}
export default async function Page({params}:{params:Promise<{id:string}>}){const {id}=await params;const p=getProduct(id);if(!p)notFound();return <Studio key={id} product={p}/>}
