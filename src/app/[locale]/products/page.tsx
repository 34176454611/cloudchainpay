import type {Metadata} from 'next';
import {getLocale} from 'next-intl/server';
import {ArrowUpRight,BookOpen,Code2,Globe2,Network,ShieldCheck,Wallet} from 'lucide-react';
import {SiteHeader} from '@/components/site-header';
import {Link} from '@/i18n/navigation';
import {Badge} from '@/components/ui/badge';
import {Card,CardContent,CardDescription,CardHeader,CardTitle} from '@/components/ui/card';

const products=[
 {id:'01',anchor:'protocol',name:'Protocol',zh:'开放协议',group:'core',icon:BookOpen,stage:'architecture',decentralization:'Open / independently implementable',description:'Defines Payment Intent, Payment Binding, Evidence, Verification and portable Receipt contracts, including canonicalization, hashing, signatures, versioning and compatibility rules.',zhDescription:'定义 Payment Intent、Payment Binding、Evidence、Verification 与可移植 Receipt 契约，包括规范化、哈希、签名、版本和兼容规则。'},
 {id:'02',anchor:'independent-verifier',name:'Independent Verifier',zh:'独立验证器',group:'core',icon:ShieldCheck,stage:'planned',decentralization:'Open / independently operated',description:'A verifier that can inspect receipt structure, signatures, hashes and available chain evidence without depending on the official API.',zhDescription:'独立检查收据结构、签名、哈希和可用链上证据，不依赖官方 API。'},
 {id:'03',anchor:'payment-infrastructure',name:'Payment Infrastructure',zh:'支付基础设施',group:'services',icon:Network,stage:'planned',decentralization:'Partially decentralized',description:'Core API, chain observers, adapters, verification orchestration, receipt services and webhooks. Hosted operation is possible, but must not become the only source of truth.',zhDescription:'包括 Core API、链观察器、适配器、验证编排、收据服务与 Webhook。允许托管运营，但不能成为唯一事实来源。'},
 {id:'04',anchor:'merchant-checkout',name:'Merchant & Checkout',zh:'商户与收银台',group:'services',icon:Wallet,stage:'planned',decentralization:'Centralized UX / non-custodial settlement',description:'Merchant authority, portal, hosted checkout, embeddable widgets and wallet interactions. Merchants retain control of funds and must be able to export and migrate their data.',zhDescription:'包括商户授权、Portal、托管收银台、嵌入式组件和钱包交互。商户保留资金控制权，并应能够导出和迁移数据。'},
 {id:'05',anchor:'developer-ecosystem',name:'Developer Ecosystem',zh:'开发者生态',group:'ecosystem',icon:Code2,stage:'planned',decentralization:'Open interfaces',description:'REST API contracts, OpenAPI definitions, TypeScript and Java SDKs, webhook tooling, examples and third-party compatibility suites.',zhDescription:'包括 REST API 契约、OpenAPI、TypeScript 与 Java SDK、Webhook 工具、示例和第三方兼容性测试。'},
 {id:'06',anchor:'official-website',name:'Official Website',zh:'官方网站',group:'ecosystem',icon:Globe2,stage:'available',decentralization:'Centrally operated / public access',description:'The public entry point for project positioning, architecture, specifications, security boundaries, developer resources and roadmap.',zhDescription:'项目定位、架构、规范、安全边界、开发者资源与路线图的公开入口。'}
] as const;

export async function generateMetadata():Promise<Metadata>{
 const zh=(await getLocale())==='zh-CN';
 const title=zh?'产品体系':'Product Architecture';
 const description=zh?'CloudChainPay 六大产品边界：开放协议、独立验证、支付基础设施、商户与收银台、开发者生态和官方网站。':'Explore the six CloudChainPay product boundaries: open protocol, independent verifier, payment infrastructure, merchant and checkout, developer ecosystem, and official website.';
 return {title,description,alternates:{canonical:zh?'/zh-CN/products':'/products',languages:{en:'/products','zh-CN':'/zh-CN/products'}},openGraph:{title,description},twitter:{card:'summary_large_image',title,description}};
}

export default async function ProductsPage(){
 const zh=(await getLocale())==='zh-CN';
 const c=zh?{
  eyebrow:'产品架构',title:'六个清晰边界，构成开放支付验证体系。',
  intro:'CloudChainPay 不以仓库数量定义产品。每个产品边界都有明确职责，并区分开放协议能力、可独立运行的验证能力与可商业化运营的服务。',
  core:'战略核心',services:'支付与商户服务',ecosystem:'开发者与公共入口',
  stage:{planned:'尚未开始实现',architecture:'架构草案 / 契约未冻结',available:'预览分支已实现 / 待本地验收'},
  dec:'去中心化边界',noteTitle:'产品状态与信任边界',
  note:'本目录描述目标产品架构，不表示所有子系统已经开发完成或投入生产。官方 API、Portal 与 Hosted Checkout 可以由服务商运营，但不能控制资金、垄断验证结论或成为历史 Receipt 的唯一验证入口。协议与基础验证规则应允许第三方独立实现。',
  docs:'查看架构总纲',roadmap:'查看开发路线图'
 }:{
  eyebrow:'PRODUCT ARCHITECTURE',title:'Six clear boundaries. One open payment verification system.',
  intro:'CloudChainPay is not defined by the number of repositories. Each product boundary has a distinct responsibility, separating open protocol capabilities, independently runnable verification and commercially operated services.',
  core:'Strategic core',services:'Payment and merchant services',ecosystem:'Developer and public entry points',
  stage:{planned:'Not started',architecture:'Architecture draft / contract not frozen',available:'Implemented on preview branch / local acceptance pending'},
  dec:'Decentralization boundary',noteTitle:'Product status and trust boundaries',
  note:'This catalogue describes the target product architecture; it does not claim that every subsystem is implemented or production-ready. The official API, Portal and hosted checkout may be operated as services, but must not control funds, monopolize verification outcomes or become the only way to verify historical receipts. Protocol contracts and foundational verification rules must remain independently implementable.',
  docs:'Read the architecture overview',roadmap:'View development roadmap'
 };
 const groups=[{id:'core',title:c.core,items:products.filter(p=>p.group==='core')},{id:'services',title:c.services,items:products.filter(p=>p.group==='services')},{id:'ecosystem',title:c.ecosystem,items:products.filter(p=>p.group==='ecosystem')}];
 return <><SiteHeader/><main id="main-content" className="container min-h-[70vh] py-20 sm:py-28">
  <header className="max-w-4xl"><p className="v1-kicker">{c.eyebrow}</p><h1 className="mt-5 text-4xl font-semibold tracking-[-.05em] sm:text-6xl">{c.title}</h1><p className="muted mt-6 max-w-3xl text-base leading-8 sm:text-lg">{c.intro}</p></header>
  <div className="mt-16 space-y-16">{groups.map(group=><section key={group.id}><div className="mb-6 flex items-center gap-3"><span className="h-px flex-1 bg-[var(--line)]"/><h2 className="text-sm font-semibold tracking-wide text-[var(--muted)]">{group.title}</h2><span className="h-px flex-1 bg-[var(--line)]"/></div><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{group.items.map(item=>{const Icon=item.icon;return <Card id={item.anchor} key={item.id} className="group flex h-full flex-col transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/40 hover:shadow-xl"><CardHeader><div className="flex items-start justify-between"><span className="grid h-12 w-12 place-items-center rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-300"><Icon size={22}/></span><span className="text-xs font-semibold text-[var(--muted)]">{item.id}</span></div><div className="pt-5"><Badge variant={item.stage==='available'?'success':'secondary'}>{c.stage[item.stage]}</Badge></div><CardTitle className="pt-2 text-xl">{zh?item.zh:item.name}</CardTitle><CardDescription>{zh?item.zhDescription:item.description}</CardDescription></CardHeader><CardContent className="mt-auto"><div className="border-t border-[var(--line)] pt-4"><p className="text-[11px] font-semibold uppercase tracking-[.12em] text-[var(--muted)]">{c.dec}</p><p className="mt-2 text-xs font-medium leading-5">{item.decentralization}</p></div></CardContent></Card>})}</div></section>)}</div>
  <aside className="mt-16 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-7 sm:p-9"><h2 className="text-xl font-semibold">{c.noteTitle}</h2><p className="muted mt-3 max-w-4xl text-sm leading-7">{c.note}</p><div className="mt-7 flex flex-wrap gap-3"><a href="https://github.com/34176454611/cloudchainpay/blob/docs/decentralization-product-review/docs/PRODUCT_ARCHITECTURE.md" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-orange-600">{c.docs}<ArrowUpRight size={15}/></a><Link href="/roadmap" className="inline-flex items-center gap-2 text-sm font-semibold text-orange-600">{c.roadmap}<ArrowRightIcon/></Link></div></aside>
  <div className="mt-10"><Link href="/" className="text-sm font-semibold text-orange-600 hover:underline">← CloudChainPay</Link></div>
 </main></>;
}
function ArrowRightIcon(){return <span aria-hidden="true">→</span>}
