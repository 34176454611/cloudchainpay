import type {Metadata} from 'next';
import {getLocale} from 'next-intl/server';
import {ArrowUpRight,BookOpen,ShieldCheck} from 'lucide-react';
import {SiteHeader} from '@/components/site-header';
import {Link} from '@/i18n/navigation';
import {DocsIndex} from '@/components/docs-index';
export async function generateMetadata():Promise<Metadata>{
 const zh=(await getLocale())==='zh-CN',title=zh?'文档中心':'Documentation',description=zh?'CloudChainPay 产品、协议、验证、API、安全与部署文档。':'CloudChainPay product, protocol, verification, API, security and operations documentation.';
 return {title,description,alternates:{canonical:zh?'/zh-CN/docs':'/docs',languages:{en:'/docs','zh-CN':'/zh-CN/docs'}},openGraph:{title,description},twitter:{card:'summary_large_image',title,description}};
}
export default async function DocsPage(){
 const locale=(await getLocale())==='zh-CN'?'zh-CN':'en',zh=locale==='zh-CN';
 return <><SiteHeader/><main id="main-content" className="container min-h-[70vh] py-16 sm:py-24">
  <header className="max-w-4xl"><p className="v1-kicker">{zh?'CLOUDCHAINPAY 文档中心':'CLOUDCHAINPAY DOCUMENTATION'}</p><h1 className="mt-5 text-4xl font-semibold tracking-[-.05em] sm:text-6xl">{zh?'理解协议，构建集成，独立验证。':'Understand the protocol. Build integrations. Verify independently.'}</h1><p className="muted mt-6 max-w-3xl text-base leading-8 sm:text-lg">{zh?'这里集中介绍 CloudChainPay 的产品边界、开放协议、支付证据、验证规则与开发资源。文档状态会明确标注；尚未发布的接口或 SDK 不会被描述为可用。':'A central guide to CloudChainPay products, open protocol, payment evidence, verification rules and developer resources. Documentation status is explicit; unreleased interfaces and SDKs are not presented as available.'}</p><div className="mt-7 flex flex-wrap gap-3"><Link href="/developers" style={{color:"#fff"}} className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700">{zh?'开发者资源':'Developer resources'}<ArrowUpRight size={15}/></Link><Link href="/protocol" className="inline-flex items-center gap-2 rounded-lg border border-[var(--line)] px-4 py-2.5 text-sm font-semibold transition hover:bg-blue-500/5">{zh?'协议概览':'Protocol overview'}<BookOpen size={15}/></Link></div></header>
  <DocsIndex locale={locale}/>
  <aside className="mt-14 grid gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8"><div><div className="flex items-center gap-2"><ShieldCheck className="text-blue-600 dark:text-blue-300" size={19}/><h2 className="font-semibold">{zh?'文档与实现状态':'Documentation and implementation status'}</h2></div><p className="muted mt-3 max-w-3xl text-sm leading-7">{zh?'协议与接口以主仓库批准的规范为准。API MVP、SDK、Webhook、CLI 和独立验证器均按真实实现状态标注；示意流程不代表已部署的生产网络。':'Approved specifications in the main repository are authoritative. API MVP, SDKs, webhooks, CLI and independent verifier resources are labeled according to implementation evidence. Conceptual flows do not imply a deployed production network.'}</p></div><a href="https://github.com/34176454611/cloudchainpay" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 dark:text-blue-300">{zh?'GitHub 文档源':'GitHub source'}<ArrowUpRight size={15}/></a></aside>
 </main></>;
}
