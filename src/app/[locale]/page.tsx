import {getLocale} from 'next-intl/server';
import {ArrowRight,ArrowUpRight,BookOpen,CheckCircle2,Code2,FileCheck2,Globe2,Layers3,Network,ShieldCheck,Wallet} from 'lucide-react';
import {SiteHeader} from '@/components/site-header';
import {PaymentPlayground} from '@/components/payment-playground';
import {Link} from '@/i18n/navigation';
import {Button} from '@/components/ui/button';
import {Badge} from '@/components/ui/badge';
import {Card,CardContent,CardDescription,CardHeader,CardTitle} from '@/components/ui/card';

export default async function Home(){
 const zh=(await getLocale())==='zh-CN';
 const c=zh?{
  eyebrow:'开放、非托管、可独立验证的 Web3 支付基础设施',
  title:'让支付发生在链上，让证据独立于平台。',
  desc:'CloudChainPay 将支付意图、链上结算、验证规则与可移植收据明确分离。商户可以接入支付服务，开发者可以复用开放协议，第三方可以在公开的规则与证据范围内独立检查支付。',
  primary:'探索产品体系',secondary:'查看项目源码',principle:'核心原则',principleTitle:'支付执行可以由服务提供，支付真实性不能只靠服务商背书。',
  principleDesc:'资金控制权留在用户与商户手中；验证规则、证据结构和基础验证能力应保持开放。',
  flow:'从支付意图到独立验证',flowDesc:'一个清晰的证据链路：声明预期支付条件，观察公共网络，按规则验证，再生成可携带的收据。',
  stages:['Payment Intent','On-chain Evidence','Verification','Portable Receipt'],
  ecosystem:'产品体系',ecosystemTitle:'六个产品边界，一个开放支付验证栈。',
  ecosystemDesc:'战略核心是协议与独立验证；支付基础设施、商户体验和开发者工具负责把能力带入真实业务。',
  products:[['开放协议','定义 Intent、Evidence、Verification、Receipt 的数据结构与规则。','战略核心',BookOpen],['独立验证器','让第三方能够复核收据、签名、哈希和可用的链上证据。','战略核心',ShieldCheck],['支付基础设施','提供 API、链观察、验证编排、收据服务与通知。','运营服务',Network],['商户与收银台','提供商户接入、Portal、Hosted Checkout 与钱包交互。','商业产品',Wallet],['开发者生态','提供 REST API 契约、SDK、Webhook、示例与兼容性工具。','开放生态',Code2],['官方网站','提供项目定位、公开文档、产品入口、安全边界与路线图。','信息入口',Globe2]],
  status:'架构说明',statusText:'产品目录描述目标产品边界，不代表所有组件已经发布。相关子项目仓库正在按新架构重新规划；本网站主仓库是当前官网的唯一代码入口。',
  build:'为开放支付验证而构建',buildDesc:'从主仓库公开文档开始，了解产品架构、去中心化边界和开发路线图。',
  docs:'查看架构文档',github:'GitHub 主仓库',footer:'面向 Web3 支付验证的开放基础设施。'
 }:{
  eyebrow:'OPEN, NON-CUSTODIAL, INDEPENDENTLY VERIFIABLE WEB3 PAYMENT INFRASTRUCTURE',
  title:'Settle on-chain. Keep payment evidence verifiable beyond the platform.',
  desc:'CloudChainPay separates payment intents, on-chain settlement, verification rules and portable receipts. Merchants can integrate payment services, developers can reuse open protocol primitives, and third parties can independently inspect payments within published rule and evidence boundaries.',
  primary:'Explore the product stack',secondary:'View source',principle:'CORE PRINCIPLES',principleTitle:'Payment services may be operated by providers. Payment truth must not depend on their endorsement alone.',
  principleDesc:'Users and merchants retain control of funds. Verification rules, evidence structures and foundational verification capabilities remain open.',
  flow:'From payment intent to independent verification',flowDesc:'A clear evidence path: declare expected payment conditions, observe the public network, verify against explicit rules, then issue a portable receipt.',
  stages:['Payment Intent','On-chain Evidence','Verification','Portable Receipt'],
  ecosystem:'PRODUCT ARCHITECTURE',ecosystemTitle:'Six product boundaries. One open payment verification stack.',
  ecosystemDesc:'Protocol and independent verification are the strategic core. Payment infrastructure, merchant experience and developer tooling bring those capabilities into real workflows.',
  products:[['Protocol','Open specifications for Intent, Evidence, Verification and Receipt structures and rules.','Strategic core',BookOpen],['Independent Verifier','Enable third parties to inspect receipts, signatures, hashes and available on-chain evidence.','Strategic core',ShieldCheck],['Payment Infrastructure','API, chain observation, verification orchestration, receipt services and notifications.','Operated service',Network],['Merchant & Checkout','Merchant onboarding, Portal, hosted checkout and wallet interactions.','Commercial product',Wallet],['Developer Ecosystem','REST API contracts, SDKs, webhooks, examples and compatibility tooling.','Open ecosystem',Code2],['Official Website','Project positioning, public documentation, product entry points, security boundaries and roadmap.','Information layer',Globe2]],
  status:'Architecture note',statusText:'This catalogue describes target product boundaries, not a claim that every component has shipped. Related subproject repositories are being replanned against the new architecture; this repository remains the source of truth for the public website.',
  build:'Build for open payment verification',buildDesc:'Start with the public documentation in the main repository to understand the product architecture, decentralization boundaries and development roadmap.',
  docs:'Read architecture docs',github:'Main GitHub repository',footer:'Open infrastructure for verifiable Web3 payments.'
 };
 const principles=zh?[
  ['Non-custodial','不接管用户私钥，不托管商户或用户资金。',Wallet],
  ['Independently verifiable','不把官方 API 或仪表盘作为唯一事实来源。',ShieldCheck],
  ['Open by design','协议、证据结构和基础验证规则可被第三方实现。',FileCheck2]
 ]:[
  ['Non-custodial','No control of user private keys and no custody of merchant or customer funds.',Wallet],
  ['Independently verifiable','The official API or dashboard is never the only source of truth.',ShieldCheck],
  ['Open by design','Protocol, evidence structures and foundational verification rules can be implemented by third parties.',FileCheck2]
 ];
 return <><SiteHeader/><main id="main-content" tabIndex={-1}>
  <section className="relative isolate overflow-hidden border-b" style={{borderColor:'var(--line)',background:'radial-gradient(ellipse at 78% 38%,rgba(180,83,50,.16),transparent 42%),linear-gradient(135deg,var(--bg),color-mix(in srgb,var(--surface) 75%,var(--bg)))'}}>
   <div className="pointer-events-none absolute inset-0 opacity-40" style={{backgroundImage:'linear-gradient(to right,var(--line) 1px,transparent 1px),linear-gradient(to bottom,var(--line) 1px,transparent 1px)',backgroundSize:'52px 52px',maskImage:'linear-gradient(to right,black,transparent 85%)'}}/>
   <div className="container relative grid min-h-[660px] items-center gap-14 py-24 lg:grid-cols-[1.05fr_.95fr]">
    <div className="max-w-3xl"><Badge variant="secondary" className="gap-2 border-orange-500/20 text-[var(--fg)]"><span className="h-2 w-2 rounded-full bg-emerald-500"/>{c.eyebrow}</Badge>
     <h1 className="mt-8 text-5xl font-semibold leading-[1.06] tracking-[-.055em] sm:text-6xl xl:text-[68px]">{c.title}</h1>
     <p className="muted mt-7 max-w-2xl text-base leading-8 sm:text-lg">{c.desc}</p>
     <div className="mt-9 flex flex-wrap gap-3"><Button asChild size="lg"><Link href="/products" style={{color:"#fff"}}>{c.primary}<ArrowRight size={17}/></Link></Button><Button asChild variant="outline" size="lg"><a href="https://github.com/34176454611/cloudchainpay" target="_blank" rel="noreferrer">{c.secondary}<ArrowUpRight size={16}/></a></Button></div>
     <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-[var(--muted)]"><span>NON-CUSTODIAL</span><span>OPEN PROTOCOL</span><span>PORTABLE RECEIPTS</span></div>
    </div>
    <div className="relative mx-auto w-full max-w-[540px]">
     <div className="absolute inset-8 rounded-full bg-orange-500/10 blur-3xl"/>
     <Card className="relative overflow-hidden border-orange-500/20 bg-[var(--surface)]/90 shadow-2xl shadow-orange-950/10 backdrop-blur">
      <CardHeader className="border-b border-[var(--line)] pb-5"><div className="flex items-center justify-between"><span className="text-xs font-semibold tracking-[.16em] text-[var(--muted)]">CLOUDCHAINPAY / PROOF FLOW</span><Badge variant="success">MODEL</Badge></div><CardTitle className="mt-2 text-xl">{zh?'支付证据生命周期':'Payment evidence lifecycle'}</CardTitle><CardDescription>{zh?'概念架构示意 · 非实时链上数据':'Conceptual architecture · Not live chain data'}</CardDescription></CardHeader>
      <CardContent className="pt-5">
       <div className="relative mx-auto aspect-[5/4] w-full max-w-[520px]" role="img" aria-label={zh?'支付意图、链上证据、独立验证器和 Receipt 组成的证据关系图':'Evidence graph connecting payment intent, on-chain evidence, independent verifier and portable receipt'}>
        <svg viewBox="0 0 500 400" className="absolute inset-0 h-full w-full" aria-hidden="true"><defs><linearGradient id="evidenceStroke" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#b45332"/><stop offset="100%" stopColor="#0f766e"/></linearGradient></defs><path className="evidence-link" d="M250 200 L120 88 M250 200 L380 88 M250 200 L120 312 M250 200 L380 312" fill="none" stroke="url(#evidenceStroke)" strokeWidth="2.5"/><circle cx="120" cy="88" r="5" fill="#b45332"/><circle cx="380" cy="88" r="5" fill="#b45332"/><circle cx="120" cy="312" r="5" fill="#0f766e"/><circle cx="380" cy="312" r="5" fill="#0f766e"/></svg>
        <div className="absolute left-[2%] top-[3%] w-[42%] rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3 shadow-lg shadow-slate-950/5 sm:p-4"><span className="flex items-center gap-2 text-orange-700 dark:text-orange-300"><FileCheck2 size={17}/><small className="font-bold tracking-wide">01 / INTENT</small></span><b className="mt-2 block text-xs sm:text-sm">{zh?'支付意图':'Payment Intent'}</b><small className="muted mt-1 block text-[10px] leading-4">{zh?'金额 · 资产 · 网络 · 收款条件':'Amount · Asset · Network · Recipient'}</small></div>
        <div className="absolute right-[2%] top-[3%] w-[42%] rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3 shadow-lg shadow-slate-950/5 sm:p-4"><span className="flex items-center gap-2 text-orange-700 dark:text-orange-300"><Globe2 size={17}/><small className="font-bold tracking-wide">02 / CHAIN</small></span><b className="mt-2 block text-xs sm:text-sm">{zh?'链上证据':'Chain Evidence'}</b><small className="muted mt-1 block text-[10px] leading-4">{zh?'交易 · 区块 · 日志 · 来源':'Tx · Block · Logs · Provenance'}</small></div>
        <div className="absolute bottom-[3%] left-[2%] w-[42%] rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3 shadow-lg shadow-slate-950/5 sm:p-4"><span className="flex items-center gap-2 text-teal-700 dark:text-teal-300"><ShieldCheck size={17}/><small className="font-bold tracking-wide">03 / VERIFY</small></span><b className="mt-2 block text-xs sm:text-sm">{zh?'独立验证':'Independent Verifier'}</b><small className="muted mt-1 block text-[10px] leading-4">{zh?'绑定 · 唯一性 · 最终性':'Binding · Uniqueness · Finality'}</small></div>
        <div className="absolute bottom-[3%] right-[2%] w-[42%] rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3 shadow-lg shadow-slate-950/5 sm:p-4"><span className="flex items-center gap-2 text-teal-700 dark:text-teal-300"><CheckCircle2 size={17}/><small className="font-bold tracking-wide">04 / RECEIPT</small></span><b className="mt-2 block text-xs sm:text-sm">{zh?'可移植凭证':'Portable Receipt'}</b><small className="muted mt-1 block text-[10px] leading-4">{zh?'签名 · 版本 · 证据引用':'Signature · Version · Evidence refs'}</small></div>
        <div className="absolute left-1/2 top-1/2 grid h-[27%] w-[27%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-orange-500/30 bg-slate-950 text-center text-white shadow-2xl shadow-orange-950/20"><span><span className="mx-auto grid h-9 w-9 place-items-center rounded-full border border-orange-300/30 bg-orange-400/10 text-orange-200"><Network size={18}/></span><b className="mt-2 block text-[9px] tracking-[.14em] sm:text-[10px]">EVIDENCE<br/>GRAPH</b></span></div>
       </div>
       <p className="muted mt-2 text-center text-[10px]">{zh?'关系图为概念示意；非实时链上数据':'Conceptual relationship map · Not live chain data'}</p>
      </CardContent>
     </Card>
    </div>
   </div>
  </section>
  <section className="container py-24 sm:py-28"><div className="max-w-3xl"><p className="v1-kicker">{c.principle}</p><h2 className="mt-5 text-3xl font-semibold tracking-[-.045em] sm:text-5xl">{c.principleTitle}</h2><p className="muted mt-5 text-base leading-8">{c.principleDesc}</p></div><div className="mt-12 grid gap-4 md:grid-cols-3">{principles.map(([title,desc,Icon],i)=>{const I=Icon as typeof Wallet;return <Card key={title as string} className="transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/40 hover:shadow-lg"><CardHeader><div className="flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-300"><I size={22}/></span><span className="text-xs text-[var(--muted)]">0{i+1}</span></div><CardTitle className="pt-4 text-xl">{title as string}</CardTitle><CardDescription>{desc as string}</CardDescription></CardHeader></Card>})}</div></section>
  <section className="border-y py-24 sm:py-28" style={{borderColor:'var(--line)',background:'color-mix(in srgb,var(--surface) 55%,var(--bg))'}}><div className="container"><div className="max-w-3xl"><p className="v1-kicker">{zh?'验证链路':'VERIFICATION FLOW'}</p><h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">{c.flow}</h2><p className="muted mt-5 leading-8">{c.flowDesc}</p></div><div className="mt-12 grid gap-3 md:grid-cols-4">{c.stages.map((stage,i)=><div key={stage} className="relative rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6"><span className="text-xs font-semibold text-orange-600 dark:text-orange-300">STEP 0{i+1}</span><h3 className="mt-5 text-lg font-semibold">{stage}</h3>{i<3?<div className="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-orange-600 md:grid"><ArrowRight size={13}/></div>:null}</div>)}</div></div></section>
  <PaymentPlayground zh={zh}/>
  <section className="container py-24 sm:py-28"><div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div className="max-w-3xl"><p className="v1-kicker">{c.ecosystem}</p><h2 className="mt-5 text-3xl font-semibold tracking-[-.045em] sm:text-5xl">{c.ecosystemTitle}</h2><p className="muted mt-5 leading-8">{c.ecosystemDesc}</p></div><Link href="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-orange-600">{zh?'查看完整产品体系':'Explore all products'}<ArrowRight size={16}/></Link></div>
   <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">{c.products.map(([name,desc,tag,Icon])=>{const I=Icon as typeof BookOpen;return <Card key={name as string} className="group transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/40 hover:shadow-xl"><CardHeader><div className="flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-300"><I size={22}/></span><Badge variant="secondary">{tag as string}</Badge></div><CardTitle className="pt-4 text-xl">{name as string}</CardTitle><CardDescription>{desc as string}</CardDescription></CardHeader></Card>})}</div>
  </section>
  <section className="container pb-24 sm:pb-32"><div className="relative overflow-hidden rounded-[28px] bg-slate-950 px-8 py-12 text-white sm:px-14 sm:py-16"><div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border border-orange-400/20"/><div className="absolute -right-8 -top-20 h-56 w-56 rounded-full border border-orange-400/20"/><div className="relative max-w-3xl"><Badge variant="secondary" className="border-white/20 bg-white/10 text-orange-200">{zh?'开放建设':'OPEN DEVELOPMENT'}</Badge><h2 className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl">{c.build}</h2><p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300">{c.buildDesc}</p><div className="mt-8 flex flex-wrap gap-3"><Button asChild className="bg-white text-slate-950 hover:bg-slate-100"><Link href="/developers" style={{color:'#0f172a'}}>{zh?'开发者入口':'Developer resources'}<ArrowRight size={16}/></Link></Button><Button asChild variant="outline" className="border-white/25 text-white hover:bg-white/10"><a href="https://github.com/34176454611/cloudchainpay" target="_blank" rel="noreferrer">{c.github}<ArrowUpRight size={16}/></a></Button></div></div></div>
   <aside className="mt-6 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6"><div className="flex items-center gap-2 text-sm font-semibold"><Layers3 size={17} className="text-orange-600"/>{c.status}</div><p className="muted mt-2 text-sm leading-7">{c.statusText}</p></aside>
  </section>
 </main>
 <footer className="border-t py-10" style={{borderColor:'var(--line)'}}><div className="container flex flex-col justify-between gap-6 sm:flex-row sm:items-center"><div><Link href="/" className="flex items-center gap-3 text-lg font-semibold"><span className="grid h-9 w-9 place-items-center rounded-xl bg-orange-600 font-bold text-white">C</span>CloudChainPay</Link><p className="muted mt-3 max-w-md text-sm leading-6">{c.footer}</p></div><div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-[var(--muted)]"><Link href="/products">{zh?'产品体系':'Products'}</Link><Link href="/protocol">{zh?'开放协议':'Protocol'}</Link><Link href="/developers">{zh?'开发者':'Developers'}</Link><Link href="/security">{zh?'安全':'Security'}</Link><Link href="/roadmap">{zh?'路线图':'Roadmap'}</Link></div></div><div className="container muted mt-8 border-t pt-5 text-xs" style={{borderColor:'var(--line)'}}>© 2026 CloudChainPay · {c.footer}</div></footer>
 </>;
}
