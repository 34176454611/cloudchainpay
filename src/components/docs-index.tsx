'use client';
import {useState} from 'react';
import {ArrowUpRight,BookOpen,Code2,Database,FileText,Search,ShieldCheck,Workflow} from 'lucide-react';
import {Card,CardDescription,CardHeader,CardTitle} from '@/components/primitives';
import {Input} from '@/components/primitives';
import {Label} from '@/components/primitives';
type Entry={id:string;category:string;title:string;description:string;href:string;status:string;icon:typeof BookOpen};
export function DocsIndex({locale}:{locale:'en'|'zh-CN'}){
 const zh=locale==='zh-CN';
 const entries:Entry[]=zh?[
  {id:'start',category:'入门',title:'从这里开始',description:'了解 CloudChainPay 的定位、核心概念、产品边界与支付验证流程。',href:'/about',status:'可阅读',icon:BookOpen},
  {id:'products',category:'产品',title:'产品与生态架构',description:'12 项生态能力、四层架构、依赖关系与实现状态。',href:'/products',status:'可阅读',icon:Workflow},
  {id:'architecture-spec',category:'架构规范',title:'正式产品架构规范',description:'阅读 12 项生态责任边界、仓库映射、依赖、去中心化边界和验收要求。',href:'https://github.com/34176454611/cloudchainpay/blob/website/v1.0-shadcn-history-pipeline/docs/PRODUCT_ARCHITECTURE.md',status:'规范文档',icon:FileText},
  {id:'protocol',category:'协议与数据模型',title:'开放协议与数据模型',description:'Payment Intent、链上证据、验证状态、Receipt 与 Registry 的信任边界。',href:'/protocol',status:'规范建设中',icon:FileText},
  {id:'flow',category:'验证与收据',title:'端到端支付证据链',description:'从商户收款意图到链上转账、验证、Receipt 和第三方独立复核。',href:'/docs/payment-evidence-flow',status:'架构说明',icon:ShieldCheck},
  {id:'history',category:'历史记录与可移植性',title:'支付历史自主权',description:'了解历史导出、导入、备份、离线收据完整性验证和平台退出后的恢复边界。',href:'/docs#history-faq',status:'V1.0 核心要求',icon:Database},
  {id:'api-sdk',category:'API 与 SDK',title:'API、OpenAPI 与 SDK',description:'查看当前 API MVP 状态、目标接口规范和 SDK 发布计划。',href:'/developers',status:'建设中',icon:Code2},
  {id:'networks',category:'钱包与网络',title:'钱包适配与链支持',description:'了解钱包适配器、链网络、Token 合约和链上数据源的边界。',href:'/products#wallet-adapters',status:'规划中',icon:Workflow},
  {id:'deploy',category:'部署与运维',title:'部署与运行',description:'Docker、Compose、自托管、配置、健康检查与运维要求。',href:'https://github.com/34176454611/cloudchainpay/blob/website/v1.0-shadcn-history-pipeline/docs/PROJECT_OVERVIEW.md',status:'项目文档',icon:Code2},
  {id:'security',category:'安全',title:'安全模型与信任边界',description:'密钥与资金控制、证据来源、RPC 依赖、异常和安全限制。',href:'/security',status:'可阅读',icon:ShieldCheck},
  {id:'contributing',category:'贡献与治理',title:'贡献、规范与项目治理',description:'查看项目总览、架构规范和公开问题跟踪入口。',href:'https://github.com/34176454611/cloudchainpay',status:'项目入口',icon:BookOpen}
 ]:[
  {id:'start',category:'Getting started',title:'Start here',description:'Understand the CloudChainPay mission, core concepts, product boundaries and payment verification flow.',href:'/about',status:'Available',icon:BookOpen},
  {id:'products',category:'Products',title:'Products & ecosystem architecture',description:'The 12 ecosystem capabilities, four layers, dependencies and implementation status.',href:'/products',status:'Available',icon:Workflow},
  {id:'architecture-spec',category:'Architecture specification',title:'Canonical product architecture',description:'Read the 12 capability boundaries, repository map, dependencies, decentralization boundaries and acceptance criteria.',href:'https://github.com/34176454611/cloudchainpay/blob/website/v1.0-shadcn-history-pipeline/docs/PRODUCT_ARCHITECTURE.md',status:'Specification',icon:FileText},
  {id:'protocol',category:'Protocol & data model',title:'Open protocol & data model',description:'Payment Intent, on-chain evidence, verification states, Receipt and Registry trust boundaries.',href:'/protocol',status:'In progress',icon:FileText},
  {id:'flow',category:'Verification & receipts',title:'End-to-end payment evidence flow',description:'From merchant intent to on-chain transfer, verification, Receipt issuance and independent review.',href:'/docs/payment-evidence-flow',status:'Architecture guide',icon:ShieldCheck},
  {id:'history',category:'History & portability',title:'Payment history portability',description:'Export, import, backup, offline Receipt integrity checks and the recovery boundary after platform shutdown.',href:'/docs#history-faq',status:'V1.0 core requirement',icon:Database},
  {id:'api-sdk',category:'API & SDK',title:'API, OpenAPI & SDKs',description:'Current API MVP status, target interface standards and SDK release plan.',href:'/developers',status:'In progress',icon:Code2},
  {id:'networks',category:'Wallets & networks',title:'Wallet adapters & networks',description:'Wallet adapters, supported networks, token contracts and chain data-source boundaries.',href:'/products#wallet-adapters',status:'Planned',icon:Workflow},
  {id:'deploy',category:'Run & operate',title:'Deployment & operations',description:'Docker, Compose, self-hosting, configuration, health checks and operational requirements.',href:'https://github.com/34176454611/cloudchainpay/blob/website/v1.0-shadcn-history-pipeline/docs/PROJECT_OVERVIEW.md',status:'Project docs',icon:Code2},
  {id:'security',category:'Security',title:'Security model & trust boundaries',description:'Key and fund control, evidence provenance, RPC dependencies, failure modes and limitations.',href:'/security',status:'Available',icon:ShieldCheck},
  {id:'contributing',category:'Contributing & governance',title:'Contributing, specifications & governance',description:'Read the project overview, architecture specification and public issue tracker.',href:'https://github.com/34176454611/cloudchainpay',status:'Project entry',icon:BookOpen}
 ];
 const [query,setQuery]=useState('');
 const filtered=entries.filter(x=>(x.category+' '+x.title+' '+x.description).toLowerCase().includes(query.trim().toLowerCase()));
 return <section className="mt-12">
  <Label htmlFor="docs-search" className="sr-only">{zh?'搜索文档':'Search documentation'}</Label>
  <div className="relative max-w-xl"><Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18}/><Input id="docs-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={zh?'搜索主题、协议、API 或关键词':'Search topics, protocol, API or keywords'} className="h-12 pl-11 pr-4"/></div>
  <p className="muted mt-3 text-xs">{zh?'显示 '+filtered.length+' / '+entries.length+' 个主题':'Showing '+filtered.length+' of '+entries.length+' topics'}</p>
  <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-3">{filtered.map(item=>{const Icon=item.icon;const external=item.href.startsWith('http'),href=zh&&!external?'/zh-CN'+item.href:item.href;return <a key={item.id} href={href} target={external?'_blank':undefined} rel={external?'noreferrer':undefined} className="group block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"><Card id={item.id} className="h-full border-[var(--line)] transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:border-blue-500/40 group-hover:shadow-xl motion-reduce:transform-none motion-reduce:transition-none"><CardHeader><div className="flex items-center justify-between"><span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-300"><Icon size={20}/></span><span className="rounded-full border border-[var(--line)] px-2.5 py-1 text-[10px] font-medium text-[var(--muted)]">{item.status}</span></div><p className="pt-4 text-[10px] font-semibold uppercase tracking-[.14em] text-[var(--muted)]">{item.category}</p><CardTitle className="text-lg">{item.title}</CardTitle><CardDescription className="leading-6">{item.description}</CardDescription><span className="inline-flex items-center gap-1 pt-2 text-xs font-semibold text-blue-700 dark:text-blue-300">{zh?'打开文档':'Open documentation'}<ArrowUpRight size={13}/></span></CardHeader></Card></a>})}</div>
  {filtered.length===0&&<p className="muted rounded-xl border border-dashed border-[var(--line)] p-8 text-center text-sm">{zh?'没有找到匹配的文档主题。':'No documentation topics match your search.'}</p>}
 </section>;
}
