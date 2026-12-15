import {Suspense} from "react";
import Collection from "@/components/Collection";
export const metadata={title:"Collection"};
export default function Page(){return <Suspense fallback={<div className="wrap page-space">Loading collection…</div>}><Collection/></Suspense>}
