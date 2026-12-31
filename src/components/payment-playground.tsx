"use client";

import {useMemo,useState} from "react";
import {AlertTriangle,CheckCircle2,Database,FileCheck2,GitBranch,Network,ShieldCheck,XCircle} from "lucide-react";
import {Label} from "@/components/ui/label";
import {Select,SelectContent,SelectItem,SelectTrigger,SelectValue} from "@/components/ui/select";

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
 const scenarioNames:Record<string,string>={exact:"精确付款",partial:"部分付款",over:"超额付款",duplicate:"重复交易认领",split:"多笔交易付款",expired:"过期后付款",confirming:"尚未达到最终性",reorg:"可能发生链重组",binding:"支付意图绑定不匹配",conflict:"证据来源不一致"};
 const scenarioNotes:Record<string,string>={
  exact:"一笔唯一且达到最终性的转账，金额与支付意图完全匹配。",
  partial:"观察金额低于请求金额。不能生成成功收据；应保持待处理状态，并按商户策略处理后续付款。",
  over:"金额超出 Intent。退款、记账或接受超额付款属于商户策略，演示不会自行推断。",
  duplicate:"同一笔交易被重复认领。必须按链特定交易标识去重，不能重复累计。",
  split:"两笔不同交易合计达到请求金额。只有正式协议配置明确允许聚合时，才可将其视为满足付款条件。",
  expired:"交易发生在 Intent 有效期之后。替换 Intent 不得静默恢复旧支付意图。",
  confirming:"交易已被观察到，但尚未达到配置的最终性阈值。需要等待更多证据。",
  reorg:"观察到的区块可能已发生重组。必须重新查询规范链数据后再判断。",
  binding:"证据与预期收款地址、资产、网络或 支付意图绑定不匹配。",
  conflict:"独立数据源给出的结果存在冲突。冲突证据不能被判定为 VERIFIED。"
 };
 const checks=zh?["网络与资产","支付意图绑定","交易唯一性","有效期","最终性","证据一致性"]:["Network & asset","Intent binding","Unique transaction","Validity window","Finality","Evidence agreement"];
 const labels=zh?{title:"交互式支付验证实验室",intro:"切换证据情境，观察验证器如何处理付款金额、交易唯一性、有效期、最终性与 支付意图绑定。这里运行的是前端规则演示，不连接真实 RPC，也不是已冻结协议的合规验证器。",select:"选择测试情境",requested:"请求金额",observed:"观察金额",txs:"交易数量",status:"演示结论",why:"判断依据",steps:"验证管线",warning:"重要边界",warningText:"演示采用保守默认值：只有精确金额、单笔唯一交易、有效期内、最终性满足且绑定匹配时才显示 VERIFIED。部分付款、超额付款、多笔聚合、重复认领和数据冲突均不会自动判定成功。真实行为必须由正式协议版本与商户策略定义。",result:{VERIFIED:"满足演示条件",INVALID:"证据不匹配",INDETERMINATE:"需要更多证据"}}:{title:"Interactive payment verification lab",intro:"Switch evidence scenarios to see how amount, transaction uniqueness, expiry, finality and Intent binding affect the verifier. This is a client-side rule illustration: it does not query live RPCs and is not a conformance verifier for a frozen protocol.",select:"Choose a scenario",requested:"Requested amount",observed:"Observed amount",txs:"Transactions",status:"Illustrative result",why:"Reasoning",steps:"Verification pipeline",warning:"Protocol boundary",warningText:"The conservative demo only returns VERIFIED for an exact amount, one unique transaction, a valid time window, finality and matching binding. Partial, excess, aggregated, duplicate and conflicting evidence is not automatically accepted. Production behavior must be defined by a versioned protocol profile and merchant policy.",result:{VERIFIED:"Demo conditions satisfied",INVALID:"Evidence mismatch",INDETERMINATE:"More evidence required"}};
 const tone=outcome==="VERIFIED"?"text-emerald-600 dark:text-emerald-400":outcome==="INVALID"?"text-rose-600 dark:text-rose-400":"text-amber-700 dark:text-amber-300";
 const Icon=outcome==="VERIFIED"?CheckCircle2:outcome==="INVALID"?XCircle:AlertTriangle;
 const stage=zh?["支付意图约束","链上证据","独立数据源","规则验证","可移植收据"]:["Intent constraints","Chain evidence","Independent sources","Rule evaluation","Portable receipt"];
 return <section id="playground" className="container py-24 sm:py-28">
  <div className="max-w-3xl"><p className="v1-kicker">{zh?"可交互验证":"INTERACTIVE EXPLORATION"}</p><h2 className="mt-5 text-3xl font-semibold tracking-[-.045em] sm:text-5xl">{labels.title}</h2><p className="muted mt-5 leading-8">{labels.intro}</p></div>
  <div className="mt-10 grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
   <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
    <Label htmlFor="scenario" className="text-sm font-semibold">{labels.select}</Label>
    <Select value={id} onValueChange={setId}>
     <SelectTrigger id="scenario" className="mt-3 w-full"><SelectValue placeholder={labels.select}/></SelectTrigger>
     <SelectContent>{scenarios.map(s=><SelectItem key={s.id} value={s.id}>{zh?scenarioNames[s.id]:s.label}</SelectItem>)}</SelectContent>
    </Select>
    <div className="mt-7 grid grid-cols-2 gap-3">
     <div className="rounded-xl bg-[var(--bg)] p-4"><span className="muted text-xs">{labels.requested}</span><strong className="mt-2 block text-2xl">100.00</strong></div>
     <div className="rounded-xl bg-[var(--bg)] p-4"><span className="muted text-xs">{labels.observed}</span><strong className="mt-2 block text-2xl">{current.received}</strong></div>
     <div className="rounded-xl bg-[var(--bg)] p-4"><span className="muted text-xs">{labels.txs}</span><strong className="mt-2 block text-2xl">{current.txs}</strong></div>
     <div className="rounded-xl bg-[var(--bg)] p-4"><span className="muted text-xs">{zh?"唯一性":"Unique"}</span><strong className="mt-2 block text-sm">{current.unique?(zh?"通过":"Pass"):(zh?"冲突":"Conflict")}</strong></div>
    </div>
    <div className="mt-5 flex flex-wrap gap-2 text-[11px]"><span className="rounded-full border border-[var(--line)] px-3 py-1">{current.beforeExpiry?(zh?"有效期内":"Within expiry"):(zh?"已过期":"Expired")}</span><span className="rounded-full border border-[var(--line)] px-3 py-1">{current.finalized?(zh?"已最终确认":"Finalised"):(zh?"未最终确认":"Not finalised")}</span><span className="rounded-full border border-[var(--line)] px-3 py-1">{current.binding?(zh?"绑定匹配":"Binding match"):(zh?"绑定不匹配":"Binding mismatch")}</span></div>
   </div>
   <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8">
    <div className="flex items-center justify-between gap-4"><span className="text-xs font-bold tracking-[.16em] text-[var(--muted)]">{labels.status}</span><span className={"flex items-center gap-2 text-sm font-bold "+tone}><Icon size={18}/>{zh?({VERIFIED:"已满足（VERIFIED）",INVALID:"证据不匹配（INVALID）",INDETERMINATE:"证据待确认（INDETERMINATE）"} as const)[outcome]:outcome}</span></div>
    <h3 className={"mt-4 text-2xl font-semibold "+tone}>{labels.result[outcome]}</h3>
    <p className="muted mt-3 text-sm leading-7">{zh?scenarioNotes[current.id]:current.note}</p>
    <div className="mt-7 rounded-xl bg-[color-mix(in_srgb,var(--blue-soft)_45%,transparent)] p-4 sm:p-5" aria-live="polite">
    <div className="flex items-center justify-between gap-3"><span className="text-[10px] font-bold tracking-[.15em] text-[var(--muted)]">{zh?"验证路径":"LIVE VERIFICATION PATH"}</span><span className="text-[10px] font-semibold text-[var(--blue)]">{zh?({VERIFIED:"满足条件",INVALID:"证据不匹配",INDETERMINATE:"待补充证据"} as const)[outcome]:outcome}</span></div>
    <div className="mt-5 grid grid-cols-5 gap-2">
     {stage.map((name,i)=>{const active=i===0?true:i===1?current.txs>0:i===2?!current.sourceConflict:i===3?outcome!=="INDETERMINATE":outcome==="VERIFIED";const done=i<4&&active;return <div key={name} className="relative min-w-0">
      <div className={"relative z-10 mx-auto grid h-9 w-9 place-items-center rounded-full border transition-all duration-700 "+(active?"border-blue-500/50 bg-blue-500/10 text-blue-600 dark:text-blue-300":"border-[var(--line)] bg-[var(--surface)] text-[var(--muted)]")}>{i===0?<FileCheck2 size={15}/>:i===1?<Network size={15}/>:i===2?<Database size={15}/>:i===3?<ShieldCheck size={15}/>:<GitBranch size={15}/>}</div>
      <p className={"mt-3 text-center text-[9px] leading-4 "+(active?"font-semibold text-[var(--fg)]":"text-[var(--muted)]")}>{name}</p>
      {i<4?<span className="absolute left-[calc(50%+18px)] right-[calc(-50%-2px)] top-[17px] h-px bg-[var(--line)]"><i className={"block h-full origin-left bg-blue-500 transition-transform duration-700 "+(done?"scale-x-100":"scale-x-0")}/></span>:null}
     </div>})}
    </div>
    <p className="muted mt-4 text-[10px] leading-5">{zh?"切换左侧情境，验证路径与结论同步变化。该演示使用模拟证据，不连接实时 RPC。":"Change the scenario to update the evidence path and outcome. This uses simulated evidence and does not query live RPCs."}</p>
   </div>
  <div className="mt-7 border-t border-[var(--line)] pt-5"><h4 className="text-sm font-semibold">{labels.why}</h4><div className="mt-4 grid gap-3 sm:grid-cols-2">
     {[[checks[0],current.binding],[checks[1],current.binding],[checks[2],current.unique],[checks[3],current.beforeExpiry],[checks[4],current.finalized&&!current.reorg],[checks[5],!current.sourceConflict]].map(([name,ok])=><div key={name as string} className="flex items-center gap-2 text-sm"><span className={ok?"text-emerald-600":"text-amber-600"}>{ok?<CheckCircle2 size={16}/>:<AlertTriangle size={16}/>}</span>{name as string}</div>)}
    </div></div>
   </div>
  </div>
  <div className="mt-6 grid gap-3 sm:grid-cols-5">{stage.map((s,i)=>{const icons=[FileCheck2,Network,Database,ShieldCheck,GitBranch];const I=icons[i];return <div key={s} className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4"><I size={18} className="text-[var(--accent)]"/><p className="mt-3 text-xs font-semibold">{s}</p><span className="muted mt-1 block text-[10px]">0{i+1}</span></div>})}</div>
  <section className="mt-8 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8">
   <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="v1-kicker">{zh?"技术架构 / 证据路径":"TECHNICAL ARCHITECTURE / EVIDENCE PATH"}</p><h3 className="mt-3 text-xl font-semibold">{zh?"数据源可替换，验证规则可独立复核":"Replaceable data sources. Independently reviewable rules."}</h3></div><span className="rounded-full border border-[var(--line)] px-3 py-1 text-[10px] font-semibold tracking-wide text-[var(--muted)]">{zh?"概念架构":"CONCEPTUAL"}</span></div>
   <div className="mt-7 grid gap-3 md:grid-cols-4">
    {[{n:zh?"公共链 / RPC":"Public chains / RPC",d:zh?"节点、区块、交易与日志":"Nodes, blocks, transactions and logs",i:Network},{n:zh?"观察器 / 链适配器":"Observer / Adapter",d:zh?"采集、解析、标注来源与最终性":"Collect, parse and label provenance / finality",i:Database},{n:zh?"独立验证器":"Independent verifier",d:zh?"校验支付意图绑定、规则与证据":"检查支付意图绑定、规则与证据",i:ShieldCheck},{n:zh?"可移植收据":"Portable Receipt",d:zh?"可导出、可独立复核":"Exportable and independently inspectable",i:FileCheck2}].map((n,i)=>{const I=n.i;return <div key={n.n} className="relative rounded-xl border border-[var(--line)] p-4"><I size={19} className="text-[var(--accent)]"/><h4 className="mt-3 text-sm font-semibold">{n.n}</h4><p className="muted mt-2 text-xs leading-5">{n.d}</p>{i<3?<span className="absolute -right-2 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--accent)] md:flex">›</span>:null}</div>})}
   </div>
   <div className="mt-4 rounded-xl bg-[var(--bg)] p-4"><p className="text-xs font-semibold">{zh?"官方服务的边界":"Official service boundary"}</p><p className="muted mt-2 text-xs leading-6">{zh?"官方 API 可以编排请求、缓存观察结果并签发服务声明，但不能成为独立验证的唯一数据源。验证器应允许接入独立 RPC 节点 / 观察器，并对来源冲突返回 INDETERMINATE。":"The official API may orchestrate requests, cache observations and issue service claims, but cannot be the sole source for independent verification. Verifiers should accept independent RPC / observer inputs and return INDETERMINATE when sources conflict."}</p></div>
  </section>
  <aside className="mt-6 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5"><div className="flex items-center justify-between gap-3"><h3 className="text-sm font-semibold">{zh?"收据正式协议状态":"Formal Receipt contract status"}</h3><span className="rounded-full border border-amber-500/30 px-3 py-1 text-[10px] font-semibold text-amber-700 dark:text-amber-300">{zh?"尚未冻结":"NOT FROZEN"}</span></div><p className="muted mt-2 text-sm leading-7">{zh?"当前主仓库已明确收据必须可移植、可独立验证且不可静默修改，但字段、规范化字节、哈希、签名算法、签名域分离、密钥轮换和跨语言测试向量尚未形成已批准的正式协议版本。因此本页面不展示虚构的正式 JSON，也不会把演示结果包装成真实收据。":"The main repository establishes that receipts must be portable, independently verifiable and immutable in history. However, the exact fields, canonical bytes, hash, signature algorithm, domain separation, key rotation and cross-language vectors are not yet an approved protocol version. This site therefore does not present invented JSON as a formal schema or turn demo outcomes into real receipts."}</p></aside>
  <aside className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/[.05] p-5"><h3 className="text-sm font-semibold">{labels.warning}</h3><p className="muted mt-2 text-sm leading-7">{labels.warningText}</p></aside>
 </section>;
}
