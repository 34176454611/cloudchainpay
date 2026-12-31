"use client";

import {useEffect,useState} from "react";
import {Blocks,CheckCircle2,FileCheck2,Wallet} from "lucide-react";

export function PaymentEvidenceNetwork({zh}:{zh:boolean}){
 const [step,setStep]=useState(0);
 useEffect(()=>{
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const timer=window.setInterval(()=>setStep(value=>(value+1)%4),2800);
  return()=>window.clearInterval(timer);
 },[]);
 const copy=zh?{
  eyebrow:"支付验证如何工作",note:"核心流程 · 概念示意，非实时链上数据",
  steps:[
   {title:"支付意图",detail:"商户声明收款地址、资产与金额",meta:"MERCHANT-DEFINED"},
   {title:"公共区块链",detail:"用户直接向商户地址转账，资金不经过平台",meta:"ON-CHAIN SETTLEMENT"},
   {title:"独立验证",detail:"检查交易、金额、资产、收款方与确认状态",meta:"EVIDENCE-BASED"},
   {title:"可移植 Receipt",detail:"生成可保存、转交并由第三方复核的凭证",meta:"PORTABLE PROOF"}
  ],
  footer:"验证不依赖 CloudChainPay 官方 API 持续在线",active:"当前演示阶段"
 }:{
  eyebrow:"HOW PAYMENT VERIFICATION WORKS",note:"CORE FLOW · CONCEPTUAL, NOT LIVE CHAIN DATA",
  steps:[
   {title:"Payment Intent",detail:"Merchant declares recipient, asset and amount",meta:"MERCHANT-DEFINED"},
   {title:"Public blockchain",detail:"Customer pays the merchant address directly",meta:"ON-CHAIN SETTLEMENT"},
   {title:"Independent verification",detail:"Check transaction, amount, asset, recipient and finality",meta:"EVIDENCE-BASED"},
   {title:"Portable Receipt",detail:"Issue evidence that can be stored, shared and re-verified",meta:"PORTABLE PROOF"}
  ],
  footer:"Verification does not depend on the CloudChainPay API staying online",active:"DEMO STAGE"
 };
 const icons=[Wallet,Blocks,CheckCircle2,FileCheck2];
 return <section className="ccp-hero-visual" role="region" aria-label={copy.eyebrow}>
  <style>{`
   .ccp-hero-visual{position:relative;width:100%;max-width:540px;margin-inline:auto;color:var(--fg);isolation:isolate}
   .ccp-hv-heading{display:flex;justify-content:space-between;align-items:center;gap:14px;padding:0 0 19px;border-bottom:1px solid color-mix(in srgb,var(--line) 75%,transparent)}
   .ccp-hv-eyebrow{font-size:10px;font-weight:800;letter-spacing:.15em;color:var(--muted)}
   .ccp-hv-note{font-size:8px;letter-spacing:.04em;color:var(--muted);text-align:right}
   .ccp-hv-flow{position:relative;display:grid;gap:5px;padding:17px 0 15px}
   .ccp-hv-flow:before{content:"";position:absolute;left:21px;top:40px;bottom:40px;width:1px;background:linear-gradient(to bottom,rgba(59,130,246,.08),rgba(59,130,246,.48),rgba(59,130,246,.08))}
   .ccp-hv-step{position:relative;display:grid;grid-template-columns:43px minmax(0,1fr);align-items:center;gap:13px;min-height:82px;padding:10px 13px 10px 0;border-radius:15px;transition:background .55s ease,transform .55s ease}
   .ccp-hv-marker{position:relative;z-index:1;display:grid;place-items:center;width:43px;height:43px;border:1px solid color-mix(in srgb,var(--line) 80%,#3b82f6);border-radius:14px;background:var(--bg);color:var(--muted);transition:color .45s,border-color .45s,background .45s,box-shadow .45s}
   .ccp-hv-step[data-active="true"] .ccp-hv-marker{color:#2563eb;border-color:rgba(59,130,246,.55);background:color-mix(in srgb,var(--surface) 75%,#dbeafe);box-shadow:0 0 0 5px rgba(59,130,246,.07)}
   .dark .ccp-hv-step[data-active="true"] .ccp-hv-marker{color:#bfdbfe;background:#12233d}
   .ccp-hv-step[data-done="true"] .ccp-hv-marker{color:#2563eb}
   .ccp-hv-copy{min-width:0}
   .ccp-hv-meta{display:block;margin-bottom:5px;color:var(--muted);font-size:8px;font-weight:750;letter-spacing:.13em}
   .ccp-hv-copy b{display:block;font-size:14px;line-height:1.35;font-weight:700;letter-spacing:-.02em}
   .ccp-hv-copy small{display:block;margin-top:4px;color:var(--muted);font-size:10px;line-height:1.5}
   .ccp-hv-state{display:inline-flex;align-items:center;gap:7px;margin:4px 0 0 56px;color:var(--muted);font-size:8px;font-weight:700;letter-spacing:.12em}
   .ccp-hv-state:before{content:"";width:5px;height:5px;border-radius:50%;background:#3b82f6;box-shadow:0 0 0 4px rgba(59,130,246,.09)}
   .ccp-hv-footer{display:flex;align-items:flex-start;gap:9px;padding-top:15px;border-top:1px solid color-mix(in srgb,var(--line) 75%,transparent);color:var(--muted);font-size:9px;line-height:1.6}
   .ccp-hv-footer svg{flex:none;color:#2563eb;margin-top:1px}
   @media(max-width:640px){.ccp-hv-heading{align-items:flex-start;flex-direction:column;gap:6px}.ccp-hv-note{text-align:left}.ccp-hv-step{min-height:76px;grid-template-columns:39px minmax(0,1fr);gap:11px}.ccp-hv-marker{width:39px;height:39px;border-radius:12px}.ccp-hv-flow:before{left:19px}.ccp-hv-copy b{font-size:13px}.ccp-hv-copy small{font-size:9px}}
   @media(prefers-reduced-motion:reduce){.ccp-hv-step,.ccp-hv-marker{transition:none!important}}
  `}</style>
  <div className="ccp-hv-heading"><span className="ccp-hv-eyebrow">{copy.eyebrow}</span><span className="ccp-hv-note">{copy.note}</span></div>
  <div className="ccp-hv-flow">
   {copy.steps.map((item,index)=>{
    const Icon=icons[index];
    return <div className="ccp-hv-step" data-active={step===index} data-done={step>index} key={item.title}>
     <span className="ccp-hv-marker"><Icon size={19} strokeWidth={1.7}/></span>
     <span className="ccp-hv-copy"><small className="ccp-hv-meta">{item.meta}</small><b>{item.title}</b><small>{item.detail}</small></span>
    </div>;
   })}
   <span className="ccp-hv-state">{copy.active} · 0{step+1}/04</span>
  </div>
  <div className="ccp-hv-footer"><CheckCircle2 size={14}/><span>{copy.footer}</span></div>
 </section>;
}
