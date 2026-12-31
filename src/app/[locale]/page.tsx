import {getLocale} from 'next-intl/server';
import {ArrowRight,ArrowUpRight,BookOpen,Database,FileCheck2,Globe2,Layers3,Network,ShieldCheck,Wallet} from 'lucide-react';
import {SiteHeader} from '@/components/site-header';
import {PaymentPlayground} from '@/components/payment-playground';
import {PaymentEvidenceNetwork} from '@/components/payment-evidence-network';
import {PaymentPipeline,PaymentHistoryPortability} from '@/components/payment-pipeline';
import {Link} from '@/i18n/navigation';
import {Button} from '@/components/primitives';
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
  flow:'支付证据模型与信任边界',flowDesc:'四个核心证据环节，说明支付意图、链上证据、独立验证和可移植收据分别承担什么责任。',
  stages:[
   {title:'支付意图',role:'定义“应该发生什么”，而不是证明付款已经发生。',input:'商户标识、收款地址、目标网络、资产合约或币种、精确金额、有效期，以及订单/随机数等唯一绑定信息。',rules:'检查字段完整性、网络与资产标识、金额精度、收款方格式、有效期和 Intent 唯一性；明确哪些字段由商户声明，哪些字段需要签名或注册记录支持。',output:'一份可被付款方、观察器和验证器共同引用的结构化支付意图。',boundary:'Intent 是待满足的条件声明，不是链上付款证明；商户填写错误或恶意声明不会因创建 Intent 而变成事实。'},
   {title:'链上证据',role:'从公共区块链取得实际发生的转账记录。',input:'网络标识、交易哈希、区块高度/哈希、交易回执、事件日志、发送方与接收方、资产和实际转账数量。',rules:'通过对应链适配器解析交易；核对交易成功状态、目标网络、Token 合约/原生资产、收款地址、实际金额、交易唯一性、区块规范性及配置的确认/最终性门槛。',output:'带有链、区块、交易位置和数据来源信息的原始证据集合，而不是平台数据库中的“已支付”标签。',boundary:'RPC/Observer 只是证据来源。单一节点可能延迟、失效或提供冲突数据；Registry 记录声明与引用，本身不证明外部链转账。'},
   {title:'独立验证',role:'将实际证据与支付意图逐项比对，得出可解释的验证结论。',input:'支付意图、链上交易证据、版本化验证规则、网络配置、最终性策略及可选的独立 RPC/数据源。',rules:'校验网络、资产、收款方、金额、有效期、交易唯一性、Intent 绑定和最终性；处理重组、重复认领及数据源冲突。证据不足或来源冲突必须返回 INDETERMINATE，不得推断为成功。',output:'带规则版本、证据引用、检查结果和失败/不确定原因的验证结果。',boundary:'验证器不托管资金，也不应盲信官方 API。第三方应能使用公开规则和自己的节点/数据源重新执行验证。'},
   {title:'可移植收据',role:'把验证结果与必要证据引用封装成可保存、转交和复核的凭证。',input:'支付意图标识、交易/区块证据引用、验证结论、规则与协议版本、时间和必要的签名/完整性材料。',rules:'按正式协议定义的字段、规范化编码、哈希/签名和版本规则生成；验证者必须能检查收据完整性，并重新取得或核验其引用的链上证据。',output:'可导出、长期保存并交由商户、用户或第三方独立复核的收据。',boundary:'收据不是平台对自身数据库的背书，也不能让过期或不充分的证据变成有效付款。正式字段与密码学格式尚未冻结，当前页面仅解释目标机制。'}
  ],
  ecosystem:'产品体系',ecosystemTitle:'三个面向用户的产品，共用一个开放支付验证底座。',
  ecosystemDesc:'P2P 支付、商户支付和支付浏览器服务于不同使用场景，同时共享开放协议与验证底层。开发者工具和基础设施属于独立架构层。',
  products:[['P2P 支付','面向个人的点对点钱包支付，使用可移植付款证明。','计划中',Wallet],['商户支付','商户入驻、结账、订单与支付管理。','部分实现',Network],['支付浏览器','公开发现支付请求、链上交易与可移植证明。','计划中',Globe2]],
  status:'架构说明',statusText:'产品目录描述目标产品边界，不代表所有组件已经发布。相关子项目仓库正在按新架构重新规划；本网站主仓库是当前官网的唯一代码入口。',
  build:'为开放支付验证而构建',buildDesc:'从主仓库公开文档开始，了解产品架构、去中心化边界和开发路线图。',
  docs:'查看架构文档',github:'GitHub 主仓库',footer:'面向 Web3 支付验证的开放基础设施。'
 }:{
  eyebrow:'OPEN, NON-CUSTODIAL, INDEPENDENTLY VERIFIABLE WEB3 PAYMENT INFRASTRUCTURE',
  title:'Settle on-chain. Keep payment evidence verifiable beyond the platform.',
  desc:'CloudChainPay separates payment intents, on-chain settlement, verification rules and portable receipts. Merchants can integrate payment services, developers can reuse open protocol primitives, and third parties can independently inspect payments within published rule and evidence boundaries.',
  primary:'Explore the product stack',secondary:'Read Docs',principle:'CORE PRINCIPLES',principleTitle:'Payment services may be operated by providers. Payment truth must not depend on their endorsement alone.',
  principleDesc:'Users and merchants retain control of funds. Verification rules, evidence structures and foundational verification capabilities remain open.',
  flow:'Evidence model and trust boundaries',flowDesc:'Four core evidence stages explain the distinct responsibilities of Payment Intent, on-chain evidence, independent verification and portable receipts.',
  stages:[
   {title:'Payment Intent',role:'Define what is expected to happen; do not treat the request as proof of payment.',input:'Merchant identity, recipient address, target network, asset/token identifier, exact amount, validity window and unique order/nonce binding.',rules:'Check required fields, network and asset identifiers, amount precision, recipient format, expiry and Intent uniqueness. Distinguish merchant claims from facts supported by signatures or registry records.',output:'A structured Payment Intent that the payer, observers and verifiers can reference consistently.',boundary:'An Intent is a declaration of expected conditions, not an on-chain payment proof. Creating one does not make an incorrect or malicious merchant claim true.'},
   {title:'On-chain evidence',role:'Retrieve the transfer that actually occurred on a public blockchain.',input:'Network identifier, transaction hash, block height/hash, transaction receipt, event logs, sender and recipient, asset and transferred amount.',rules:'Parse through the relevant chain adapter; check execution status, network, token contract/native asset, recipient, actual amount, transaction uniqueness, canonical block and configured confirmation/finality threshold.',output:'Raw evidence with chain, block, transaction-location and source provenance—not merely a “paid” flag in a platform database.',boundary:'RPCs and observers are evidence sources. A single node may lag, fail or conflict. A Registry records claims and references; it does not prove transfers on external chains.'},
   {title:'Independent verification',role:'Compare observed evidence against the Intent and produce an explainable result.',input:'Payment Intent, on-chain evidence, versioned verification rules, network profile, finality policy and optional independent RPC/data sources.',rules:'Check network, asset, recipient, amount, expiry, uniqueness, Intent binding and finality; handle reorgs, duplicate claims and source conflicts. Insufficient or conflicting evidence must return INDETERMINATE, never an assumed success.',output:'A verification result with rule version, evidence references, individual checks and reasons for failure or uncertainty.',boundary:'The verifier does not custody funds and must not blindly trust the official API. Third parties should be able to rerun checks with public rules and their own nodes/data sources.'},
   {title:'Portable receipt',role:'Package the verification result and necessary evidence references into a durable, shareable record.',input:'Payment Intent identifier, transaction/block evidence references, verification result, protocol/rule version, timestamps and required integrity/signature material.',rules:'Follow the eventual protocol’s field, canonical encoding, hash/signature and version rules. A verifier must check receipt integrity and independently retrieve or validate referenced chain evidence.',output:'An exportable receipt that merchants, users and third parties can retain and independently re-check.',boundary:'A receipt is not an endorsement of the platform database and cannot turn expired or insufficient evidence into valid payment. The formal fields and cryptographic format are not frozen; this section describes the target model.'}
  ],
  ecosystem:'PRODUCT ARCHITECTURE',ecosystemTitle:'Three user-facing products. One open payment verification stack.',
  ecosystemDesc:'P2P Payment, Merchant Payments and Payment Explorer serve distinct user needs while sharing the same open protocol and verification foundations. Developer tooling and infrastructure have separate architecture boundaries.',
  products:[['P2P Payment','Direct wallet-to-wallet payments with portable payment evidence.','Planned',Wallet],['Merchant Payments','Merchant onboarding, checkout, orders and payment operations.','Partial implementation',Network],['Payment Explorer','Public discovery of payment requests, transactions and portable proofs.','Planned',Globe2]],
  status:'Architecture note',statusText:'This catalogue describes target product boundaries, not a claim that every component has shipped. Related subproject repositories are being replanned against the new architecture; this repository remains the source of truth for the public website.',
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
     <div className="mt-9 flex flex-wrap gap-3"><Button asChild size="lg" style={{color:"var(--primary-foreground)"}}><Link href="/products">{c.primary}<ArrowRight size={17}/></Link></Button><Button asChild variant="outline" size="lg"><Link href="/docs">{c.secondary}<ArrowUpRight size={16}/></Link></Button></div>
     <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-[var(--muted)]"><span>{zh?'非托管':'NON-CUSTODIAL'}</span><span>{zh?'开放协议':'OPEN PROTOCOL'}</span><span>{zh?'可移植收据':'PORTABLE RECEIPTS'}</span></div>
    </div>
    <div className="relative mx-auto w-full max-w-[540px]"><PaymentEvidenceNetwork zh={zh}/></div>
   </div>
  </section>
  <section className="container py-24 sm:py-28"><div className="max-w-3xl"><p className="v1-kicker">{c.principle}</p><h2 className="mt-5 text-3xl font-semibold tracking-[-.045em] sm:text-5xl">{c.principleTitle}</h2><p className="muted mt-5 text-base leading-8">{c.principleDesc}</p></div><div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{principles.map(([title,desc,Icon],i)=>{const I=Icon as typeof Wallet;return <Card key={title as string} className="transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-lg"><CardHeader><div className="flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-300"><I size={22}/></span><span className="text-xs text-[var(--muted)]">0{i+1}</span></div><CardTitle className="pt-4 text-xl">{title as string}</CardTitle><CardDescription>{desc as string}</CardDescription></CardHeader></Card>})}</div></section>
  <PaymentPipeline zh={zh}/>
  <PaymentHistoryPortability zh={zh}/>
  <section className="border-y py-24 sm:py-28" style={{borderColor:'var(--line)',background:'color-mix(in srgb,var(--surface) 55%,var(--bg))'}}><div className="container"><div className="max-w-3xl"><p className="v1-kicker">{zh?'验证链路':'VERIFICATION FLOW'}</p><h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">{c.flow}</h2><p className="muted mt-5 leading-8">{c.flowDesc}</p></div><div className="mt-12 grid gap-4 lg:grid-cols-2">{c.stages.map((stage,i)=><article key={stage.title}><Card className="relative h-full p-6 sm:p-7"><div className="flex flex-wrap items-center justify-between gap-3"><span className="text-xs font-semibold text-blue-600 dark:text-blue-300">{zh?'阶段':'STEP'} 0{i+1}</span><Badge variant="secondary">{zh?'证据链环节':'EVIDENCE STAGE'}</Badge></div><h3 className="mt-4 text-xl font-semibold">{stage.title}</h3><p className="muted mt-2 text-sm leading-7">{stage.role}</p><dl className="mt-5 grid gap-4"><div><dt className="text-xs font-bold text-[var(--fg)]">{zh?'输入':'INPUT'}</dt><dd className="muted mt-1 text-sm leading-6">{stage.input}</dd></div><div><dt className="text-xs font-bold text-[var(--fg)]">{zh?'验证规则':'VALIDATION RULES'}</dt><dd className="muted mt-1 text-sm leading-6">{stage.rules}</dd></div><div><dt className="text-xs font-bold text-[var(--fg)]">{zh?'输出':'OUTPUT'}</dt><dd className="muted mt-1 text-sm leading-6">{stage.output}</dd></div><div className="rounded-xl bg-blue-500/[.06] p-4"><dt className="text-xs font-bold text-blue-700 dark:text-blue-300">{zh?'信任边界':'TRUST BOUNDARY'}</dt><dd className="muted mt-1 text-sm leading-6">{stage.boundary}</dd></div></dl></Card></article>)}</div></div></section>
  <PaymentPlayground zh={zh}/>
  <section className="container py-24 sm:py-28"><div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div className="max-w-3xl"><p className="v1-kicker">{c.ecosystem}</p><h2 className="mt-5 text-3xl font-semibold tracking-[-.045em] sm:text-5xl">{c.ecosystemTitle}</h2><p className="muted mt-5 leading-8">{c.ecosystemDesc}</p></div><Link href="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600">{zh?'查看完整产品体系':'Explore all products'}<ArrowRight size={16}/></Link></div>
   <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">{c.products.map(([name,desc,tag,Icon])=>{const I=Icon as typeof BookOpen;return <Card key={name as string} className="group transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-xl"><CardHeader><div className="flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-300"><I size={22}/></span><Badge variant="secondary">{tag as string}</Badge></div><CardTitle className="pt-4 text-xl">{name as string}</CardTitle><CardDescription>{desc as string}</CardDescription></CardHeader></Card>})}</div>
  </section>
  <section className="container pb-24 sm:pb-32"><div className="relative overflow-hidden rounded-[28px] bg-slate-950 px-8 py-12 text-white sm:px-14 sm:py-16"><div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border border-blue-400/20"/><div className="absolute -right-8 -top-20 h-56 w-56 rounded-full border border-blue-400/20"/><div className="relative max-w-3xl"><Badge variant="secondary" className="border-white/20 bg-white/10 text-blue-200">{zh?'开放建设':'OPEN DEVELOPMENT'}</Badge><h2 className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl">{c.build}</h2><p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300">{c.buildDesc}</p><div className="mt-8 flex flex-wrap gap-3"><Button asChild className="bg-white text-slate-950 hover:bg-slate-100"><Link href="/developers" style={{color:'#0f172a'}}>{zh?'开发者入口':'Developer resources'}<ArrowRight size={16}/></Link></Button><Button asChild variant="outline" className="border-white/25 bg-slate-900 text-white hover:bg-slate-800"><a href="https://github.com/34176454611/cloudchainpay" target="_blank" rel="noreferrer">{c.github}<ArrowUpRight size={16}/></a></Button></div></div></div>
   <aside className="mt-6 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6"><div className="flex items-center gap-2 text-sm font-semibold"><Layers3 size={17} className="text-blue-600"/>{c.status}</div><p className="muted mt-2 text-sm leading-7">{c.statusText}</p></aside>
  </section>
 </main>
 <footer className="border-t py-10" style={{borderColor:'var(--line)'}}><div className="container flex flex-col justify-between gap-6 sm:flex-row sm:items-center"><div><Link href="/" className="flex items-center gap-3 text-lg font-semibold"><span className="grid h-9 w-9 place-items-center rounded-xl bg-blue-600 font-bold text-white">C</span>CloudChainPay</Link><p className="muted mt-3 max-w-md text-sm leading-6">{c.footer}</p></div><div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-[var(--muted)]"><Link href="/products">{zh?'产品体系':'Products'}</Link><Link href="/docs">{zh?'文档':'Docs'}</Link><Link href="/protocol">{zh?'协议与生态':'Protocol & Ecosystem'}</Link><Link href="/developers">{zh?'开发者':'Developers'}</Link><Link href="/security">{zh?'安全':'Security'}</Link><Link href="/roadmap">{zh?'路线图':'Roadmap'}</Link><Link href="/about">{zh?'关于':'About'}</Link></div></div><div className="container muted mt-8 border-t pt-5 text-xs" style={{borderColor:'var(--line)'}}>© 2026 CloudChainPay · {c.footer}</div></footer>
 </>;
}
