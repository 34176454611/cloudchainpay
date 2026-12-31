"use client";
import React,{useEffect,useState} from "react";
type Notice={id:number;kind:"success"|"error"|"info";message:string};
let sequence=0;
function emit(kind:Notice["kind"],message:string){if(typeof window!=="undefined")window.dispatchEvent(new CustomEvent("ccp:notice",{detail:{id:++sequence,kind,message}}));}
export const toast={success:(m:string)=>emit("success",m),error:(m:string)=>emit("error",m),info:(m:string)=>emit("info",m)};
export function Toaster(){const [items,setItems]=useState<Notice[]>([]);useEffect(()=>{const handler=(e:Event)=>{const n=(e as CustomEvent<Notice>).detail;setItems(v=>[...v,n]);window.setTimeout(()=>setItems(v=>v.filter(x=>x.id!==n.id)),3600)};window.addEventListener("ccp:notice",handler);return()=>window.removeEventListener("ccp:notice",handler)},[]);return <div aria-live="polite" aria-atomic="false" className="fixed bottom-4 right-4 z-[100] flex w-[min(92vw,360px)] flex-col gap-2">{items.map(n=><div key={n.id} role="status" className="rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-sm shadow-xl"><span className={n.kind==="success"?"text-emerald-600":n.kind==="error"?"text-red-600":"text-blue-600"}>{n.kind.toUpperCase()}</span><p className="mt-1">{n.message}</p></div>)}</div>}
