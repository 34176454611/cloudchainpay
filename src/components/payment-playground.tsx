"use client";

import {useMemo,useState} from "react";
import {AlertTriangle,CheckCircle2,Database,FileCheck2,GitBranch,Network,ShieldCheck,XCircle} from "lucide-react";

type Outcome = "VERIFIED" | "INVALID" | "INDETERMINATE";
type Scenario = {id:string;label:string;received:string;txs:number;unique:boolean;beforeExpiry:boolean;finalized:boolean;binding:boolean;reorg:boolean;sourceConflict:boolean;note:string};
const scenarios:Scenario[]=[
 {id:"exact",label:"Exact payment",received:"100.00",txs:1,unique:true,beforeExpiry:true,finalized:true,binding:true,reorg:false,sourceConflict:false,note:"One unique, finalised transfer matches the requested amount and Payment Intent."},
 {id:"partial",label:"Partial payment",received:"65.00",txs:1,unique:true,beforeExpiry:true,finalized:true,binding:true,reorg:false,sourceConflict:false,note:"The observed amount is below the requested amount. Do not issue a successful payment receipt; keep the intent open for policy-driven follow-up."},
 {id:"over",label:"Overpayment",received:"125.00",txs:1,unique:true,beforeExpiry:true,finalized:true,binding:true,reorg:false,sourceConflict:false,note:"The amount exceeds the intent. Refund, credit or accept-overpay behavior is a merchant policy decision and is not inferred by this demo."},
 {id:"duplicate",label:"Duplicate transaction claim",received:"200.00",txs:2,unique:false,beforeExpiry:true,finalized:true,binding:true,reorg:false,sourceConflict:false,note:"The same transaction is claimed more than once. Deduplicate by chain-specific transaction identity; never count it twice."},
 {id:"split",label:"Multiple transfers",received:"100.00",txs:2,unique:true,beforeExpiry:true,finalized:true,binding:true,reorg:false,sourceConflict:false,note:"Two distinct transfers sum to the requested amount. This is only eligible when the eventual protocol profile explicitly permits aggregation."},
 {id:"expired",label:"Transfer after expiry",received:"100.00",txs:1,unique:true,beforeExpiry:false,finalized:true,binding:true,reorg:false,sourceConflict:false,note:"The transfer falls outside the intent validity window. A replacement intent must not silently revive the expired one."},
 {id:"confirming",label:"Not finalised",received:"100.00",txs:1,unique:true,beforeExpiry:true,finalized:false,binding:true,reorg:false,sourceConflict:false,note:"The transaction is visible but has not met the configured finality threshold. Wait for more evidence."},
 {id:"reorg",label:"Possible chain reorganisation",received:"100.00",txs:1,unique:true,beforeExpiry:true,finalized:false,binding:true,reorg:true,sourceConflict:false,note:"The observed block may have been reorganised. Re-query canonical chain data before deciding."},
 {id:"binding",label:"Intent binding mismatch",received:"100.00",txs:1,unique:true,beforeExpiry:true,finalized:true,binding:false,reorg:false,sourceConflict:false,note:"The evidence does not match the expected recipient, asset, network or intent binding."},
 {id:"conflict",label:"Evidence sources disagree",received:"100.00",txs:1,unique:true,beforeExpiry:true,finalized:true,binding:true,reorg:false,sourceConflict:true,note:"Independent data sources disagree. Conflicting evidence must not be promoted to VERIFIED."}
];
function classify(s:Scenario):Outcome{
 if(!s.binding||!s.beforeExpiry)return "INVALID";
 if(s.sourceConflict||s.reorg||!s.finalized||!s.unique)return "INDETERMINATE";
 const got=Number(s.received);
 if(got>100||got<100)return "INDETERMINATE";
 if(s.txs>1)return "INDETERMINATE";
 return "VERIFIED";
}
export function PaymentPlayground({zh}:{zh:boolean}){
 const [id,setId]=useState("exact");
 const current=useMemo(()=>scenarios.find(s=>s.id===id)??scenarios[0],[id]);
 const outcome=classify(current);
 const labels=zh?{title:"交互式支付验证实验室",intro:"切换证据情境，观察验证器如何处理付款金额、交易唯一性、有效期、最终性与 Intent 绑定。这里运行的是前端规则演示，不连接真实 RPC，也不是已冻结协议的合规验证器。",select:"选择测试情境",requested:"请求金额",observed:"观察金额",txs:"交易数量",status:"演示结论",why:"判断依据",steps:"验证管线",warning:"重要边界",warningText:"演示采用保守默认值：只有精确金额、单笔唯一交易、有效期内、最终性满足且绑定匹配时才显示 VERIFIED。部分付款、超额付款、多笔聚合、重复认领和数据冲突均不会自动判定成功。真实行为必须由正式协议版本与商户策略定义。",result:{VERIFIED:"满足演示条件",INVALID:"证据不匹配",INDETERMINATE:"需要更多证据"}}:{title:"Interactive payment verification lab",intro:"Switch evidence scenarios to see how amount, transaction uniqueness, expiry, finality and Intent binding affect the verifier. This is a client-side rule illustration: it does not query live RPCs and is not a conformance verifier for a frozen protocol.",select:"Choose a scenario",requested:"Requested amount",observed:"Observed amount",txs:"Transactions",status:"Illustrative result",why:"Reasoning",steps:"Verification pipeline",warning:"Protocol boundary",warningText:"The conservative demo only returns VERIFIED for an exact amount, one unique transaction, a valid time window, finality and matching binding. Partial, excess, aggregated, duplicate and conflicting evidence is not automatically accepted. Production behavior must be defined by a versioned protocol profile and merchant policy.",result:{VERIFIED:"Demo conditions satisfied",INVALID:"Evidence mismatch",INDETERMINATE:"More evidence required"}};
 const tone=outcome==="VERIFIED"?"text-emerald-600 dark:text-emerald-400":outcome==="INVALID"?"text-rose-600 dark:text-rose-400":"text-amber-700 dark:text-amber-300";
 const Icon=outcome==="VERIFIED"?CheckCircle2:outcome==="INVALID"?XCircle:AlertTriangle;
 const stage=zh?["Intent 约束","链上证据","独立数据源","规则验证","可移植 Receipt"]:["Intent constraints","Chain evidence","Independent sources","Rule evaluation","Portable receipt"];
 return <section id="playground" className="container py-24 sm:py-28">
  <div className="max-w-3xl"><p className="v1-kicker">{zh?"可交互验证":"INTERACTIVE EXPLORATION"}</p><h2 className="mt-5 text-3xl font-semibold tracking-[-.045em] sm:text-5xl">{labels.title}</h2><p className="muted mt-5 leading-8">{labels.intro}</p></div>
  <div className="mt-10 grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
   <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
    <label htmlFor="scenario" className="text-sm font-semibold">{labels.select}</label>
    <select id="scenario" value={id} onChange={e=>setId(e.target.value)} className="mt-3 w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3 text-sm">
     {scenarios.map(s=><option key={s.id} value={s.id}>{s.label}</option>)}
    </select>
    <div className="mt-7 grid grid-cols-2 gap-3">
     <div className="rounded-xl bg-[var(--bg)] p-4"><span className="muted text-xs">{labels.requested}</span><strong className="mt-2 block text-2xl">100.00</strong></div>
     <div className="rounded-xl bg-[var(--bg)] p-4"><span className="muted text-xs">{labels.observed}</span><strong className="mt-2 block text-2xl">{current.received}</strong></div>
     <div className="rounded-xl bg-[var(--bg)] p-4"><span className="muted text-xs">{labels.txs}</span><strong className="mt-2 block text-2xl">{current.txs}</strong></div>
     <div className="rounded-xl bg-[var(--bg)] p-4"><span className="muted text-xs">{zh?"唯一性":"Unique"}</span><strong className="mt-2 block text-sm">{current.unique?(zh?"通过":"Pass"):(zh?"冲突":"Conflict")}</strong></div>
    </div>
    <div className="mt-5 flex flex-wrap gap-2 text-[11px]"><span className="rounded-full border border-[var(--line)] px-3 py-1">{current.beforeExpiry?(zh?"有效期内":"Within expiry"):(zh?"已过期":"Expired")}</span><span className="rounded-full border border-[var(--line)] px-3 py-1">{current.finalized?(zh?"已最终确认":"Finalised"):(zh?"未最终确认":"Not finalised")}</span><span className="rounded-full border border-[var(--line)] px-3 py-1">{current.binding?(zh?"绑定匹配":"Binding match"):(zh?"绑定不匹配":"Binding mismatch")}</span></div>
   </div>
   <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8">
    <div className="flex items-center justify-between gap-4"><span className="text-xs font-bold tracking-[.16em] text-[var(--muted)]">{labels.status}</span><span className={"flex items-center gap-2 text-sm font-bold "+tone}><Icon size={18}/>{outcome}</span></div>
    <h3 className={"mt-4 text-2xl font-semibold "+tone}>{labels.result[outcome]}</h3>
    <p className="muted mt-3 text-sm leading-7">{current.note}</p>
    <div className="mt-7 border-t border-[var(--line)] pt-5"><h4 className="text-sm font-semibold">{labels.why}</h4><div className="mt-4 grid gap-3 sm:grid-cols-2">
     {[["Network & asset",current.binding],["Intent binding",current.binding],["Unique transaction",current.unique],["Validity window",current.beforeExpiry],["Finality",current.finalized&&!current.reorg],["Evidence agreement",!current.sourceConflict]].map(([name,ok])=><div key={name as string} className="flex items-center gap-2 text-sm"><span className={ok?"text-emerald-600":"text-amber-600"}>{ok?<CheckCircle2 size={16}/>:<AlertTriangle size={16}/>}</span>{name as string}</div>)}
    </div></div>
   </div>
  </div>
  <div className="mt-6 grid gap-3 sm:grid-cols-5">{stage.map((s,i)=>{const icons=[FileCheck2,Network,Database,ShieldCheck,GitBranch];const I=icons[i];return <div key={s} className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4"><I size={18} className="text-[var(--accent)]"/><p className="mt-3 text-xs font-semibold">{s}</p><span className="muted mt-1 block text-[10px]">0{i+1}</span></div>})}</div>
  <aside className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/[.05] p-5"><h3 className="text-sm font-semibold">{labels.warning}</h3><p className="muted mt-2 text-sm leading-7">{labels.warningText}</p></aside>
 </section>;
}
