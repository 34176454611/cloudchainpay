"use client";

import {useEffect,useState} from "react";
import {ArrowDownLeft,ArrowUpRight,Check,Code2,FileCheck2,Fingerprint,Globe2,Network,ShieldCheck,Wallet} from "lucide-react";

export function PaymentEvidenceNetwork({zh}:{zh:boolean}){
 const [step,setStep]=useState(0);
 useEffect(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const t=window.setInterval(()=>setStep(s=>(s+1)%5),2400);return()=>window.clearInterval(t)},[]);
 const copy=zh?{eyebrow:"OPEN WEB3 PAYMENT VERIFICATION",merchant:"商户域名身份",intent:"支付意图",chains:"公共区块链网络",observe:"独立观察器",evidence:"链上证据",verify:"独立验证",receipt:"可移植 Receipt",third:"第三方复核",api:"开放 API · SDK · Checkout",protocol:"开放协议 · 无需许可",steps:["商户自主声明身份","创建结构化支付意图","从公共网络观察交易","按公开规则独立验证","生成可移植支付凭证"],sim:"概念示意 · 非实时链上数据"}:{eyebrow:"OPEN WEB3 PAYMENT VERIFICATION",merchant:"Merchant domain identity",intent:"Payment Intent",chains:"Public blockchain networks",observe:"Independent observers",evidence:"On-chain evidence",verify:"Independent verifier",receipt:"Portable Receipt",third:"Third-party review",api:"Open API · SDK · Checkout",protocol:"Open protocol · Permissionless",steps:["Merchant-controlled identity","Create structured payment intent","Observe public network activity","Verify against open rules","Issue portable payment evidence"],sim:"Conceptual model · Not live chain data"};
 return <div className="ccp-hero-visual" aria-label={copy.eyebrow}>
  <style>{`
   .ccp-hero-visual{position:relative;width:100%;min-height:570px;color:var(--fg);isolation:isolate}
   .ccp-hero-visual:before{content:"";position:absolute;inset:7% -8% 8%;z-index:-1;background:radial-gradient(ellipse at 50% 48%,rgba(59,130,246,.12),transparent 62%);pointer-events:none}
   .ccp-hv-top{display:flex;justify-content:space-between;gap:12px;align-items:center;padding:5px 0 20px;border-bottom:1px solid color-mix(in srgb,var(--line) 70%,transparent);font-size:9px;font-weight:750;letter-spacing:.16em;color:var(--muted)}
   .ccp-hv-model{font-size:9px;letter-spacing:0;color:var(--muted);font-weight:500}
   .ccp-hv-map{position:relative;height:430px;margin-top:10px}
   .ccp-hv-svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
   .ccp-hv-path{fill:none;stroke:color-mix(in srgb,#3b82f6 34%,var(--line));stroke-width:1.15;stroke-dasharray:2 7;opacity:.85}
   .ccp-hv-flow{fill:none;stroke:#3b82f6;stroke-width:1.8;stroke-linecap:round;stroke-dasharray:3 13;animation:ccp-flow 8s linear infinite}
   .ccp-hv-flow.alt{stroke:#60a5fa;animation-delay:-3s}
   .ccp-hv-flow.out{stroke:#2563eb;animation-delay:-5s}
   .ccp-hv-node{position:absolute;display:flex;align-items:center;gap:9px;min-width:132px;max-width:164px}
   .ccp-hv-icon{width:32px;height:32px;display:grid;place-items:center;border-radius:11px;background:color-mix(in srgb,var(--surface) 84%,#dbeafe);color:#2563eb;border:1px solid color-mix(in srgb,#3b82f6 22%,var(--line));flex:none}
   .dark .ccp-hv-icon{background:#12233d;color:#93c5fd;border-color:#29466f}
   .ccp-hv-node b{display:block;font-size:10px;font-weight:700;line-height:1.35}
   .ccp-hv-node small{display:block;color:var(--muted);font-size:8px;margin-top:3px;line-height:1.35}
   .ccp-hv-merchant{left:1%;top:3%}.ccp-hv-intent{left:1%;top:27%}.ccp-hv-chains{left:1%;top:58%}.ccp-hv-observer{left:34%;top:3%}.ccp-hv-evidence{left:34%;top:75%}
   .ccp-hv-verifier{right:0;top:35%}.ccp-hv-receipt{right:0;top:72%}.ccp-hv-third{right:0;top:5%}
   .ccp-hv-core{position:absolute;left:50%;top:48%;transform:translate(-50%,-50%);width:116px;text-align:center}
   .ccp-hv-core-mark{margin:auto;width:58px;height:58px;border-radius:20px;display:grid;place-items:center;color:#2563eb;background:linear-gradient(145deg,rgba(59,130,246,.16),rgba(96,165,250,.05));border:1px solid rgba(59,130,246,.32);box-shadow:0 0 0 9px rgba(59,130,246,.035)}
   .dark .ccp-hv-core-mark{color:#93c5fd;background:#10233f}
   .ccp-hv-core b{display:block;margin-top:13px;font-size:9px;letter-spacing:.12em}
   .ccp-hv-core small{display:block;margin-top:4px;font-size:8px;color:var(--muted)}
   .ccp-hv-chainline{display:flex;gap:5px;margin-top:7px}.ccp-hv-chainline i{width:5px;height:5px;border-radius:50%;background:#3b82f6;opacity:.8}
   .ccp-hv-bottom{display:flex;justify-content:space-between;gap:12px;align-items:center;border-top:1px solid color-mix(in srgb,var(--line) 70%,transparent);padding-top:14px}
   .ccp-hv-stage{display:flex;align-items:center;gap:9px;font-size:10px;font-weight:650}
   .ccp-hv-stage em{font-style:normal;color:#2563eb;font-variant-numeric:tabular-nums}
   .ccp-hv-tags{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:7px;font-size:8px;color:var(--muted)}
   .ccp-hv-tags span{padding:5px 8px;border-radius:99px;background:color-mix(in srgb,var(--surface) 75%,transparent);border:1px solid var(--line)}
   @keyframes ccp-flow{to{stroke-dashoffset:-128}}
   @media(max-width:640px){.ccp-hero-visual{min-height:520px}.ccp-hv-map{height:390px}.ccp-hv-node{min-width:105px;max-width:120px;gap:6px}.ccp-hv-icon{width:27px;height:27px;border-radius:9px}.ccp-hv-node b{font-size:8px}.ccp-hv-node small{font-size:7px}.ccp-hv-merchant,.ccp-hv-intent,.ccp-hv-chains{left:0}.ccp-hv-observer,.ccp-hv-evidence{left:31%}.ccp-hv-verifier,.ccp-hv-receipt,.ccp-hv-third{right:0}.ccp-hv-core{width:90px}.ccp-hv-core-mark{width:46px;height:46px;border-radius:16px}.ccp-hv-core b{font-size:7px}.ccp-hv-tags{display:none}}
   @media(prefers-reduced-motion:reduce){.ccp-hv-flow{animation:none}}
  `}</style>
  <div className="ccp-hv-top"><span>{copy.eyebrow}</span><span className="ccp-hv-model">{copy.sim}</span></div>
  <div className="ccp-hv-map">
   <svg className="ccp-hv-svg" viewBox="0 0 520 430" preserveAspectRatio="none" aria-hidden="true">
    <path className="ccp-hv-path" d="M85 38 C150 38 165 135 260 207 S365 125 450 160"/><path className="ccp-hv-path" d="M85 145 C160 145 178 180 260 207 S370 280 450 315"/><path className="ccp-hv-path" d="M85 285 C150 285 180 235 260 207 S360 80 450 38"/><path className="ccp-hv-path" d="M260 55 L260 207 L260 330"/>
    <path className="ccp-hv-flow" d="M85 38 C150 38 165 135 260 207"/><path className="ccp-hv-flow alt" d="M85 145 C160 145 178 180 260 207"/><path className="ccp-hv-flow" d="M85 285 C150 285 180 235 260 207"/><path className="ccp-hv-flow out" d="M260 207 C345 207 360 315 450 315"/>
    <circle cx="260" cy="207" r="79" fill="none" stroke="rgba(59,130,246,.13)" strokeDasharray="2 8"/><circle cx="260" cy="207" r="58" fill="none" stroke="rgba(59,130,246,.17)"/>
   </svg>
   <div className="ccp-hv-node ccp-hv-merchant"><span className="ccp-hv-icon"><Globe2 size={16}/></span><span><b>{copy.merchant}</b><small>DNS · Merchant control</small></span></div>
   <div className="ccp-hv-node ccp-hv-intent"><span className="ccp-hv-icon"><Wallet size={16}/></span><span><b>{copy.intent}</b><small>Amount · Asset · Recipient</small></span></div>
   <div className="ccp-hv-node ccp-hv-chains"><span className="ccp-hv-icon"><Network size={16}/></span><span><b>{copy.chains}</b><small>Ethereum · TRON · BNB</small></span></div>
   <div className="ccp-hv-node ccp-hv-observer"><span className="ccp-hv-icon"><ArrowDownLeft size={16}/></span><span><b>{copy.observe}</b><small>Independent RPC sources</small></span></div>
   <div className="ccp-hv-node ccp-hv-evidence"><span className="ccp-hv-icon"><Fingerprint size={16}/></span><span><b>{copy.evidence}</b><small>Tx · Logs · Finality · Provenance</small></span></div>
   <div className="ccp-hv-core"><span className="ccp-hv-core-mark"><ShieldCheck size={25}/></span><b>CLOUDCHAINPAY</b><small>{copy.protocol}</small><span className="ccp-hv-chainline"><i/><i/><i/></span></div>
   <div className="ccp-hv-node ccp-hv-third"><span className="ccp-hv-icon"><Code2 size={16}/></span><span><b>{copy.third}</b><small>External implementations</small></span></div>
   <div className="ccp-hv-node ccp-hv-verifier"><span className="ccp-hv-icon"><Check size={16}/></span><span><b>{copy.verify}</b><small>Rules · Binding · Finality</small></span></div>
   <div className="ccp-hv-node ccp-hv-receipt"><span className="ccp-hv-icon"><FileCheck2 size={16}/></span><span><b>{copy.receipt}</b><small>Portable · Inspectable</small></span></div>
  </div>
  <div className="ccp-hv-bottom"><div className="ccp-hv-stage"><em>0{step+1}</em><span>{copy.steps[step]}</span><ArrowUpRight size={13}/></div><div className="ccp-hv-tags"><span>{copy.api}</span><span>Non-custodial</span></div></div>
 </div>
}
