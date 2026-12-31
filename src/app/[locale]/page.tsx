import {getLocale} from 'next-intl/server';
import {ArrowRight,ArrowUpRight,Database,FileCheck2,ShieldCheck,Wallet} from 'lucide-react';
import {SiteHeader} from '@/components/site-header';
import {PaymentEvidenceNetwork} from '@/components/payment-evidence-network';
import {PaymentPipeline,PaymentHistoryPortability} from '@/components/payment-pipeline';
import {Link} from '@/i18n/navigation';
import {Badge} from '@/components/primitives';
import {Card,CardDescription,CardHeader,CardTitle} from '@/components/primitives';

export default async function Home(){
 const zh=(await getLocale())==='zh-CN';
 const c=zh?{
  eyebrow:'开放、非托管、可独立验证的 Web3 支付基础设施',
  title:'让支付发生在链上，让证据独立于平台。',
  desc:'CloudChainPay 将支付意图、链上结算、验证规则与可移植收据明确分离。商户可以接入支付服务，开发者可以复用开放协议，第三方可以在公开的规则与证据范围内独立检查支付。',
  primary:'探索产品体系',secondary:'阅读文档',principle:'核心原则',principleTitle:'支付执行可以由服务提供，支付真实性不能只靠服务商背书。',
  principleDesc:'资金控制权留在用户与商户手中；验证规则、证据结构和基础验证能力保持开放；支付历史可由用户自行保存和迁移。',
  flow:'支付证据模型与信任边界',flowDesc:'不再重复支付步骤，而是明确参与方各自能声明、记录、验证和持有什么。',trust:[
   {title:'商户声明',label:'CLAIM',desc:'商户提供订单、收款地址、资产、金额与有效期。这些字段定义付款条件，但商户声明本身不构成链上付款事实。',boundary:'声明不等于事实'},
   {title:'公共链记录',label:'PUBLIC FACT',desc:'区块链记录交易执行结果与资产转移事件。任何人都可以通过独立节点或数据源重新取得这些公开记录。',boundary:'平台不能改写链上记录'},
   {title:'独立验证',label:'INDEPENDENT CHECK',desc:'验证器依据公开规则，将支付条件与链上证据进行比对。验证可由 CloudChainPay 以外的第三方独立执行。',boundary:'服务商不是最终裁判'},
   {title:'收据持有',label:'USER-OWNED',desc:'付款方、商户或第三方可以自行保存和迁移收据，并在需要时重新检查完整性及其引用的链上证据。',boundary:'历史不依赖单一平台'}
  ],
  build:'为开放支付验证而构建',buildDesc:'从主仓库公开文档开始，了解产品架构、去中心化边界和开发路线图。',
  docs:'查看架构文档',github:'GitHub 主仓库',footer:'面向 Web3 支付验证的开放基础设施。'
 }:{
  eyebrow:'OPEN, NON-CUSTODIAL, INDEPENDENTLY VERIFIABLE WEB3 PAYMENT INFRASTRUCTURE',
  title:'Settle on-chain. Keep payment evidence verifiable beyond the platform.',
  desc:'CloudChainPay separates payment intents, on-chain settlement, verification rules and portable receipts. Merchants can integrate payment services, developers can reuse open protocol primitives, and third parties can independently inspect payments within published rule and evidence boundaries.',
  primary:'Explore the product stack',secondary:'Read Docs',principle:'CORE PRINCIPLES',principleTitle:'Payment services may be operated by providers. Payment truth must not depend on their endorsement alone.',
  principleDesc:'Users and merchants retain control of funds. Verification rules, evidence structures and foundational verification capabilities remain open.',
  flow:'Payment evidence and trust boundaries',flowDesc:'Rather than repeating the payment steps, this model clarifies what each participant may claim, record, verify and retain.',trust:[
   {title:'Merchant claims',label:'CLAIM',desc:'The merchant supplies the order, recipient, asset, amount and expiry. These fields define payment conditions; the claim itself is not an on-chain fact.',boundary:'A claim is not proof'},
   {title:'Public chain records',label:'PUBLIC FACT',desc:'The blockchain records transaction execution and asset-transfer events. Anyone can retrieve those public records through independent nodes or data sources.',boundary:'The platform cannot rewrite chain history'},
   {title:'Independent verification',label:'INDEPENDENT CHECK',desc:'A verifier compares payment conditions with on-chain evidence under published rules. Third parties can run this process without CloudChainPay.',boundary:'The service provider is not the final authority'},
   {title:'Receipt ownership',label:'USER-OWNED',desc:'Payers, merchants and third parties can retain and migrate receipts, then re-check their integrity and referenced on-chain evidence when needed.',boundary:'History survives the platform'}
  ],
  build:'Build for open payment verification',buildDesc:'Start with the public documentation in the main repository to understand the product architecture, decentralization boundaries and development roadmap.',
  docs:'Read architecture docs',github:'Main GitHub repository',footer:'Open infrastructure for verifiable Web3 payments.'
 };
 const principles=zh?[
  ['非托管','不接管用户私钥，不托管商户或用户资金。',Wallet],
  ['可独立验证','不把官方 API 或仪表盘作为唯一事实来源。',ShieldCheck],
  ['开放设计','协议、证据结构和基础验证规则可被第三方实现。',FileCheck2],
  ['历史自主权','付款方和收款方可以保存、导出、迁移自己的支付历史。',Database]
 ]:[
  ['Non-custodial','No control of user private keys and no custody of merchant or customer funds.',Wallet],
  ['Independently verifiable','The official API or dashboard is never the only source of truth.',ShieldCheck],
  ['Open by design','Protocol, evidence structures and foundational verification rules can be implemented by third parties.',FileCheck2],
  ['User-owned history','Payers and merchants can retain, export and migrate their own payment history.',Database]
 ];
 return <><SiteHeader/><main id="main-content" tabIndex={-1}>
  <section className="relative isolate overflow-hidden border-b" style={{borderColor:'var(--line)',background:'radial-gradient(ellipse at 78% 38%,rgba(59,130,246,.10),transparent 42%),linear-gradient(135deg,var(--bg),color-mix(in srgb,var(--surface) 75%,var(--bg)))'}}>
   <div className="pointer-events-none absolute inset-0 opacity-40" style={{backgroundImage:'linear-gradient(to right,var(--line) 1px,transparent 1px),linear-gradient(to bottom,var(--line) 1px,transparent 1px)',backgroundSize:'52px 52px',maskImage:'linear-gradient(to right,black,transparent 85%)'}}/>
   <div className="container relative grid min-h-[660px] items-center gap-14 py-24 lg:grid-cols-[1.05fr_.95fr]">
    <div className="max-w-3xl"><Badge variant="secondary" className="gap-2 border-blue-500/20 text-[var(--fg)]"><span className="h-2 w-2 rounded-full bg-emerald-500"/>{c.eyebrow}</Badge>
     <h1 className="mt-8 text-5xl font-semibold leading-[1.06] tracking-[-.055em] sm:text-6xl xl:text-[68px]">{c.title}</h1>
     <p className="muted mt-7 max-w-2xl text-base leading-8 sm:text-lg">{c.desc}</p>
     <div className="mt-9 flex flex-wrap gap-3"><Link href="/products" className="inline-flex h-12 items-center gap-2 rounded-xl bg-blue-600 px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">{c.primary}<ArrowRight size={17}/></Link><Link href="/docs" className="inline-flex h-12 items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-6 text-sm font-semibold text-[var(--fg)] transition-colors hover:bg-[var(--accent-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">{c.secondary}<ArrowUpRight size={16}/></Link></div>
     <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-[var(--muted)]"><span>{zh?'非托管':'NON-CUSTODIAL'}</span><span>{zh?'开放协议':'OPEN PROTOCOL'}</span><span>{zh?'可移植收据':'PORTABLE RECEIPTS'}</span></div>
    </div>
    <div className="relative mx-auto w-full max-w-[540px]"><PaymentEvidenceNetwork zh={zh}/></div>
   </div>
  </section>
  <section className="container py-24 sm:py-28"><div className="max-w-3xl"><p className="v1-kicker">{c.principle}</p><h2 className="mt-5 text-3xl font-semibold tracking-[-.045em] sm:text-5xl">{c.principleTitle}</h2><p className="muted mt-5 text-base leading-8">{c.principleDesc}</p></div><div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{principles.map(([title,desc,Icon],i)=>{const I=Icon as typeof Wallet;return <Card key={title as string} className="transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-lg"><CardHeader><div className="flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-xl bg-blue-500/10 text-blue-700 dark:text-blue-300 dark:text-blue-300"><I size={22}/></span><span className="text-xs text-[var(--muted)]">0{i+1}</span></div><CardTitle className="pt-4 text-xl">{title as string}</CardTitle><CardDescription>{desc as string}</CardDescription></CardHeader></Card>})}</div></section>
  <PaymentPipeline zh={zh}/>
  <PaymentHistoryPortability zh={zh}/>
  <section className="border-y py-20 sm:py-24" style={{borderColor:'var(--line)',background:'color-mix(in srgb,var(--surface) 55%,var(--bg))'}}><div className="container"><div className="max-w-3xl"><p className="v1-kicker">{zh?'信任边界':'TRUST MODEL'}</p><h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-.035em] sm:text-4xl">{c.flow}</h2><p className="muted mt-4 max-w-2xl text-base leading-7">{c.flowDesc}</p></div><div className="mt-10 grid auto-rows-fr gap-4 sm:grid-cols-2 xl:grid-cols-4">{c.trust.map((item,i)=><article key={item.title} className="min-w-0"><Card className="flex h-full min-h-[250px] flex-col p-6 sm:p-7"><div className="flex items-center justify-between gap-3"><span className="text-xs font-semibold text-blue-700 dark:text-blue-300">0{i+1}</span><Badge variant="secondary">{item.label}</Badge></div><h3 className="mt-6 min-h-[3.25rem] text-xl font-semibold leading-snug tracking-tight">{item.title}</h3><p className="muted mt-3 flex-1 text-sm leading-7">{item.desc}</p><div className="mt-6 border-t border-[var(--line)] pt-4 text-xs font-semibold leading-5 text-blue-700 dark:text-blue-300">{item.boundary}</div></Card></article>)}</div></div></section>
  <section className="container pb-24 sm:pb-32"><div className="relative overflow-hidden rounded-[28px] bg-slate-950 px-8 py-12 text-white sm:px-14 sm:py-16"><div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border border-blue-400/20"/><div className="absolute -right-8 -top-20 h-56 w-56 rounded-full border border-blue-400/20"/><div className="relative max-w-3xl"><Badge variant="secondary" className="border-white/20 bg-white/10 text-blue-200">{zh?'开放建设':'OPEN DEVELOPMENT'}</Badge><h2 className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl">{c.build}</h2><p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300">{c.buildDesc}</p><div className="mt-8 flex flex-wrap gap-3"><Link href="/developers" className="inline-flex h-10 items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-950 shadow-sm transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400">{zh?'开发者入口':'Developer resources'}<ArrowRight size={16}/></Link><a href="https://github.com/34176454611/cloudchainpay" target="_blank" rel="noreferrer" className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/25 bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400">{c.github}<ArrowUpRight size={16}/></a></div></div></div>
  </section>
 </main>
 <footer className="border-t py-10" style={{borderColor:'var(--line)'}}><div className="container flex flex-col justify-between gap-6 sm:flex-row sm:items-center"><div><Link href="/" className="flex items-center gap-3 text-lg font-semibold"><span className="grid h-9 w-9 place-items-center rounded-xl bg-blue-600 font-bold text-white">C</span>CloudChainPay</Link><p className="muted mt-3 max-w-md text-sm leading-6">{c.footer}</p></div><div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-[var(--muted)]"><Link href="/products">{zh?'产品体系':'Products'}</Link><Link href="/docs">{zh?'文档':'Docs'}</Link><Link href="/protocol">{zh?'协议与生态':'Protocol & Ecosystem'}</Link><Link href="/developers">{zh?'开发者':'Developers'}</Link><Link href="/security">{zh?'安全':'Security'}</Link><Link href="/roadmap">{zh?'路线图':'Roadmap'}</Link><Link href="/about">{zh?'关于':'About'}</Link></div></div><div className="container muted mt-8 border-t pt-5 text-xs" style={{borderColor:'var(--line)'}}>© 2026 CloudChainPay · {c.footer}</div></footer>
 </>;
}
