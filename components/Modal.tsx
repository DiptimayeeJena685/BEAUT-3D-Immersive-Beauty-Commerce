"use client";
import {useEffect,useRef} from "react";
import {X} from "lucide-react";
export default function Modal({title,open,onClose,children,drawer=false}:{title:string;open:boolean;onClose:()=>void;children:React.ReactNode;drawer?:boolean}){
 const dialog=useRef<HTMLDialogElement>(null),closeRef=useRef(onClose);
 closeRef.current=onClose;
 useEffect(()=>{const d=dialog.current;if(!d)return;if(open&&!d.open){d.showModal();return()=>{if(d.open)d.close()}}else if(!open&&d.open)d.close()},[open]);
 return <dialog ref={dialog} className={`experience-dialog ${drawer?"drawer-dialog":""}`} aria-label={title} onCancel={e=>{e.preventDefault();closeRef.current()}} onClick={e=>{if(e.target===dialog.current)closeRef.current()}}><div className="dialog-inner"><header className="dialog-heading"><h2>{title}</h2><button type="button" className="icon close-dialog" onClick={onClose} aria-label="Close dialog"><X size={24}/></button></header>{open&&children}</div></dialog>
}
