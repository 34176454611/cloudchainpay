import type {Metadata} from 'next';
import {getLocale} from 'next-intl/server';
import {ArrowUpRight,BookOpen,Code2,FileCheck2,GitBranch,ShieldCheck,Workflow} from 'lucide-react';
import {SiteHeader} from '@/components/site-header';
import {Link} from '@/i18n/navigation';
import {Badge} from '@/components/ui/badge';
import {Card,CardDescription,CardHeader,CardTitle} from '@/components/ui/card';

export async function generateMetadata():Promise<Metadata>{
 const zh=(await getLocale())==='zh-CN';
 const title=zh?'开发者资源':'Developer Resources';
 const description=zh?'CloudChainPay 开放协议、API 契约、独立验证器和第三方集成开发入口。':'Developer entry points for CloudChainPay protocol specifications, API contracts, independent verification and third-party integrations.';
 return {title,description,alternates:{canonical:zh?'/zh-CN/developers':'/developers',languages:{en:'/developers','zh-CN':'/zh-CN/developers'}},openGraph:{title,description},twitter:{card:'summary_large_image',title,description}};
}

export default async function DevelopersPage(){
 const zh=(await getLocale())==='zh-CN';
 const c=zh?{
  eyebrow:'开发者中心',title:'基于开放契约构建支付能力。',
  intro:'CloudChainPay 的开发入口围绕协议、验证器和 API 契约组织。公开规范应先于具体服务实现；第三方不应被要求依赖某一家托管服务。',
  resources:[
   ['Protocol & Product Architecture','协议与产品架构','查看产品边界、信任模型、Payment Intent、Evidence 与 Receipt 的架构要求。',BookOpen],
   ['AI Development Roadmap','AI 开发路线图','了解协议冻结、独立验证器、支付基础设施与商户体验的实施顺序。',Workflow],
   ['Decentralization Review','去中心化评估','查看哪些能力必须开放独立运行，哪些服务允许中心化商业运营。',ShieldCheck]
  ],
  contracts:'接口与实现原则',rules:[
   ['Contract-first','契约优先','先定义版本化 API 契约、Schema、错误模型和兼容性规则，再实现具体服务。'],
   ['RESTful API','RESTful 接口','资源导向的 HTTP API、明确状态码、幂等语义、分页和 OpenAPI 文档。'],
   ['Java backend direction','Java 后端方向','新 API 的目标主开发语言为 Java 21+ / Spring Boot；最终技术决策以主仓库 ADR 和 API 契约为准。'],
   ['Independent verification','独立验证','离线可完成的 Receipt 检查不得依赖官方 API；需要 RPC 的步骤必须明确数据来源与验证范围。']
  ],
  warningTitle:'当前开发状态',warning:'主仓库正在建立新的产品架构与开发契约。历史 API、Merchant Portal 和 Protocol 子仓库属于旧实现，不作为新架构的技术或接口基线。新服务的接口、语言和数据模型应以主仓库正式批准的规范为准。',
  mainRepo:'主项目 GitHub',readme:'项目总览',metaTitle:'开发者',metaDescription:'CloudChainPay 开放协议、API 契约、独立验证器和第三方集成资源。'
 }:{
  eyebrow:'DEVELOPER CENTER',title:'Build payment capabilities on open contracts.',
  intro:'CloudChainPay developer resources are organized around protocol, verifier and API contracts. Public specifications should precede service implementations; third parties should not be forced to depend on a single hosted operator.',
  resources:[
   ['Protocol & Product Architecture','Product boundaries, trust model and requirements for Payment Intent, Evidence and Receipt.','Read the architecture, trust model and requirements for Payment Intent, Evidence and Receipt.',BookOpen],
   ['AI Development Roadmap','Implementation sequence for protocol freeze, independent verifier, payment infrastructure and merchant experience.','Understand the implementation sequence for protocol freeze, independent verifier, payment infrastructure and merchant experience.',Workflow],
   ['Decentralization Review','Which capabilities must remain independently operable and which services may be centrally commercialized.','Review which capabilities must remain independently operable and which services may be centrally commercialized.',ShieldCheck]
  ],
  contracts:'Interface and implementation principles',rules:[
   ['Contract-first','Versioned API contracts, schemas, error models and compatibility rules come before service implementation.'],
   ['RESTful API','Resource-oriented HTTP APIs with explicit status codes, idempotency semantics, pagination and OpenAPI documentation.'],
   ['Java backend direction','The target primary language for the new API is Java 21+ / Spring Boot; final decisions follow approved ADRs and API contracts in the main repository.'],
   ['Independent verification','Offline receipt checks must not depend on the official API. RPC-dependent checks must disclose data sources and verification scope.']
  ],
  warningTitle:'Current development status',warning:'The main repository is establishing the new product architecture and development contracts. Historical API, Merchant Portal and Protocol repositories contain legacy implementations and are not the technical or interface baseline for the new architecture. New service interfaces, languages and data models must follow specifications approved in the main repository.',
  mainRepo:'Main GitHub repository',readme:'Project overview',metaTitle:'Developers',metaDescription:'CloudChainPay protocol, API contracts, independent verification and third-party integration resources.'
 };
 const resources=zh?c.resources.map(([name,title,desc,icon])=>({name,title,desc,icon})):c.resources.map(([name,desc,title,icon])=>({name,title:name,desc,icon}));
 const rules=zh?c.rules:c.rules.map(([name,desc])=>({title:name,desc}));
 return <><SiteHeader/><main id="main-content" className="container min-h-[70vh] py-20 sm:py-28">
  <header className="max-w-4xl"><p className="v1-kicker">{c.eyebrow}</p><h1 className="mt-5 text-4xl font-semibold tracking-[-.05em] sm:text-6xl">{c.title}</h1><p className="muted mt-6 max-w-3xl text-base leading-8 sm:text-lg">{c.intro}</p></header>
  <section className="mt-14"><div className="grid gap-4 md:grid-cols-3">{resources.map(({name,title,desc,icon:Icon})=>{const I=Icon as typeof BookOpen;const href=name==='Protocol & Product Architecture'?'https://github.com/34176454611/cloudchainpay/blob/docs/decentralization-product-review/docs/PRODUCT_ARCHITECTURE.md':name==='AI Development Roadmap'?'https://github.com/34176454611/cloudchainpay/blob/docs/decentralization-product-review/docs/AI_DEVELOPMENT_ROADMAP.md':'https://github.com/34176454611/cloudchainpay/blob/docs/decentralization-product-review/docs/DECENTRALIZATION_REVIEW.md';return <a key={name as string} href={href} target="_blank" rel="noreferrer" className="block"><Card className="h-full transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-xl"><CardHeader><div className="flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-300"><I size={22}/></span><ArrowUpRight size={17} className="text-[var(--muted)]"/></div><CardTitle className="pt-5 text-lg">{title as string}</CardTitle><CardDescription>{desc as string}</CardDescription></CardHeader></Card></a>})}</div></section>
  <section className="mt-20"><div className="max-w-3xl"><p className="v1-kicker">{zh?'ENGINEERING CONTRACTS':'ENGINEERING CONTRACTS'}</p><h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{c.contracts}</h2></div><div className="mt-8 grid gap-3 md:grid-cols-2">{rules.map((rule,i)=>{const title=zh?rule[0] as string:rule.title as string;const desc=zh?rule[2] as string:rule.desc as string;return <Card key={title}><CardHeader><div className="flex items-center justify-between"><CardTitle className="text-base">{title}</CardTitle><Badge variant="secondary">0{i+1}</Badge></div><CardDescription>{desc}</CardDescription></CardHeader></Card>})}</div></section>
  <aside className="mt-14 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-7"><div className="flex items-center gap-2"><GitBranch size={18} className="text-amber-600"/><h2 className="font-semibold">{c.warningTitle}</h2></div><p className="muted mt-3 text-sm leading-7">{c.warning}</p></aside>
  <div className="mt-10 flex flex-wrap gap-5 text-sm font-semibold"><a href="https://github.com/34176454611/cloudchainpay" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-blue-600">{c.mainRepo}<ArrowUpRight size={15}/></a><a href="https://github.com/34176454611/cloudchainpay/blob/main/README.md" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-blue-600">{c.readme}<ArrowUpRight size={15}/></a><Link href="/roadmap" className="inline-flex items-center gap-2 text-blue-600">{zh?'开发路线图':'Development roadmap'}<ArrowUpRight size={15}/></Link></div>
  <div className="mt-12"><Link href="/" className="text-sm font-semibold text-blue-600 hover:underline">← CloudChainPay</Link></div>
 </main></>;
}
