"use client";
import React,{Suspense,useEffect,useMemo,useRef,useState} from "react";
import {Canvas,useThree} from "@react-three/fiber";
import {OrbitControls,Environment,Lightformer,useGLTF,ContactShadows,Html} from "@react-three/drei";
import * as THREE from "three";
import type {OrbitControls as OrbitControlsImpl} from "three-stdlib";
import {Pause,Play,RotateCcw,ZoomIn,ZoomOut,Move} from "lucide-react";
import {Product} from "@/lib/products";
import type {StudioTheme} from "./Viewer";
import Image from "next/image";
class SceneBoundary extends React.Component<{fallback:React.ReactNode;children:React.ReactNode},{failed:boolean}>{
 state={failed:false};static getDerivedStateFromError(){return {failed:true}};render(){return this.state.failed?this.props.fallback:this.props.children}
}
function Model({url}:{url:string}){
 const {scene}=useGLTF(url);
 const {clone,scale,position}=useMemo(()=>{const clone=scene.clone(true);const box=new THREE.Box3().setFromObject(clone);const center=box.getCenter(new THREE.Vector3()),size=box.getSize(new THREE.Vector3());const scale=2.35/Math.max(size.x,size.y,size.z);return {clone,scale,position:new THREE.Vector3(-center.x*scale,-center.y*scale,-center.z*scale)}},[scene]);
 return <primitive object={clone} scale={scale} position={position}/>;
}
function ContextWatcher({onLost}:{onLost:()=>void}){const {gl}=useThree();useEffect(()=>{const handler=(event:Event)=>{event.preventDefault();onLost()};gl.domElement.addEventListener("webglcontextlost",handler);return()=>gl.domElement.removeEventListener("webglcontextlost",handler)},[gl,onLost]);return null}
function Fallback({product}:{product:Product}){
 const [angle,setAngle]=useState<"front"|"side"|"back">("front"),[zoom,setZoom]=useState(1),[missing,setMissing]=useState(false);
 return <div className="viewer-fallback angle-fallback"><div className="fallback-render" style={{transform:`scale(${zoom})`}}><Image src={missing?product.image:`/images/views/${product.id}-${angle}.webp`} alt={`${angle} rendered view of ${product.name}`} fill priority sizes="(max-width: 800px) 100vw, 50vw" onError={()=>setMissing(true)}/></div><div className="angle-presets" aria-label="Rendered product angles">{(["front","side","back"] as const).map(a=><button key={a} aria-pressed={a===angle} className={a===angle?"active":""} onClick={()=>{setAngle(a);setMissing(false)}}>{a[0].toUpperCase()+a.slice(1)}</button>)}</div><div className="viewer-controls"><button aria-label="Zoom in" onClick={()=>setZoom(z=>Math.min(1.6,z+.15))}><ZoomIn size={19}/></button><button aria-label="Zoom out" onClick={()=>setZoom(z=>Math.max(.7,z-.15))}><ZoomOut size={19}/></button><button aria-label="Reset view" onClick={()=>{setAngle("front");setZoom(1);setMissing(false)}}><RotateCcw size={18}/></button></div><div className="fallback-label">Rendered angles · live 3D unavailable</div></div>
}
export default function Scene({product,hero,theme}:{product:Product;hero:boolean;theme:StudioTheme}){
 const controls=useRef<OrbitControlsImpl|null>(null);
 const colors=theme==="daylight"?{key:"#e8f5ff",fill:"#ffffff",ambient:1.5,power:2.5}:theme==="night"?{key:"#faafa1",fill:"#b9bcff",ambient:.72,power:2.8}:{key:"#fff0d9",fill:"#f2d0b4",ambient:1.2,power:2.25};
 function angle(position:[number,number,number]){const c=controls.current;if(!c)return;setSpinning(false);c.object.position.set(...position);c.target.set(0,0,0);c.update()}
 const [supported,setSupported]=useState<boolean|null>(null),[spinning,setSpinning]=useState(false);
 useEffect(()=>{try{const canvas=document.createElement("canvas");const gl=canvas.getContext("webgl2");setSupported(!!gl);gl?.getExtension("WEBGL_lose_context")?.loseContext()}catch{setSupported(false)}setSpinning(hero&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches)},[hero]);
 function zoom(factor:number){const c=controls.current;if(!c)return;const camera=c.object,offset=camera.position.clone().sub(c.target);const distance=THREE.MathUtils.clamp(offset.length()*factor,c.minDistance,c.maxDistance);camera.position.copy(c.target.clone().add(offset.normalize().multiplyScalar(distance)));c.update()}
 if(supported===null)return <div className="viewer-loader">Preparing your 3D product…</div>;
 if(!supported)return <Fallback product={product}/>;
 return <SceneBoundary key={product.id} fallback={<Fallback product={product}/>}><div className="canvas-frame"><Canvas shadows={false} dpr={[1,1.5]} gl={{alpha:true,antialias:true,powerPreference:"high-performance"}} camera={{position:[0.7,0.45,4.9],fov:39,near:.1,far:100}}>
 <ContextWatcher onLost={()=>setSupported(false)}/><ambientLight intensity={colors.ambient}/><directionalLight position={[-4,5,5]} intensity={colors.power} color={colors.key}/><directionalLight position={[4,0,2]} intensity={1.1} color={colors.fill}/>
 <Suspense fallback={<Html center><div className="canvas-loading">Loading 3D model…</div></Html>}>
 <Environment key={theme} resolution={128}><Lightformer form="rect" intensity={3} color={colors.key} position={[0,4,3]} scale={[6,3,1]} target={[0,0,0]}/><Lightformer form="rect" intensity={2.3} color="#fff" position={[-4,1,1]} scale={[3,5,1]} target={[0,0,0]}/><Lightformer form="rect" intensity={1.8} color={colors.fill} position={[4,2,-4]} scale={[3,6,1]} target={[0,0,0]}/></Environment>
 <Model url={product.model}/><ContactShadows position={[0,-1.23,0]} opacity={.27} scale={5} blur={3} far={3} resolution={256} frames={1}/>
 </Suspense>
 <OrbitControls ref={controls} autoRotate={spinning} autoRotateSpeed={.65} enablePan={false} enableDamping minDistance={2.7} maxDistance={8} minPolarAngle={Math.PI/4} maxPolarAngle={Math.PI*0.8} target={[0,0,0]} />
 </Canvas></div><div className="viewer-controls"><button onClick={()=>setSpinning(s=>!s)} aria-label={spinning?"Pause rotation":"Auto rotate"} title={spinning?"Pause rotation":"Auto rotate"}>{spinning?<Pause size={17}/>:<Play size={17}/>}</button><button onClick={()=>zoom(.82)} aria-label="Zoom in" title="Zoom in"><ZoomIn size={18}/></button><button onClick={()=>zoom(1.22)} aria-label="Zoom out" title="Zoom out"><ZoomOut size={18}/></button><button onClick={()=>{controls.current?.reset();setSpinning(false)}} aria-label="Reset view" title="Reset view"><RotateCcw size={17}/></button></div>{!hero&&<div className="angle-presets"><button onClick={()=>angle([0,.25,4.9])}>Front</button><button onClick={()=>angle([4.9,.25,0])}>Side</button><button onClick={()=>angle([0,.25,-4.9])}>Back</button></div>}<div className="drag-hint"><Move size={13}/> Drag to rotate · Pinch or scroll to zoom</div></SceneBoundary>
}
