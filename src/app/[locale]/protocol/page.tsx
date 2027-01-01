import type {Metadata} from 'next';
import {getLocale} from 'next-intl/server';
import {ArrowUpRight,CheckCircle2,FileCheck2,Link2,ShieldCheck} from 'lucide-react';
import {SiteHeader} from '@/components/site-header';
import {Link} from '@/i18n/navigation';
import {Badge} from '@/components/primitives';
import {Card,CardDescription,CardHeader,CardTitle} from '@/components/primitives';
import {Alert,AlertDescription,AlertTitle} from '@/components/primitives';

export async function generateMetadata():Promise<Metadata>{
 const zh=(await getLocale())==='zh-CN';
 const title=zh?'开放协议':'Open Protocol';
 const description=zh?'CloudChainPay 如何分离支付意图、链上证据、确定性验证和可移植收据。':'How CloudChainPay separates payment intent, on-chain evidence, deterministic verification and portable receipts.';
 return {title,description,alternates:{canonical:zh?'/zh-CN/protocol':'/protocol',languages:{en:'/protocol','zh-CN':'/zh-CN/protocol'}},openGraph:{title,description},twitter:{card:'summary_large_image',title,description}};
}
export default async function ProtocolPage(){
 const zh=(await getLocale())==='zh-CN';
 const c=zh?{
  eyebrow:'开放协议',title:'验证能力不应依赖平台长期存在。',
  intro:'CloudChainPay 的协议层定义可移植的支付声明、证据引用、验证规则和收据格式。官方服务可以帮助采集与计算，但不应成为历史支付证明的唯一解释者。',
  stages:[
   ['Payment Intent','支付意图','描述商户、网络、资产、金额、收款条件、有效期与授权上下文。',FileCheck2],
   ['Evidence','链上证据','引用可复核的交易、区块、日志和数据来源，并明确网络标识。',Link2],
   ['Verification','确定性验证','按版本化规则检查 Intent 与链上证据的绑定关系；证据不足时返回 INDETERMINATE。',ShieldCheck],
   ['Receipt','可移植收据','携带验证声明、规则版本、证据引用和签发者信息，供第三方复核。',CheckCircle2]
  ],
  boundaries:'信任边界',b1:'Receipt 签名证明签发者对内容作出声明及内容完整性，不自动证明链上事实真实。',b2:'Registry 可以记录声明、身份和授权引用，但不能替代对外部链转账的验证。',b3:'离线可完成的验证步骤不依赖官方 API；需要 RPC 的步骤必须披露数据源和验证范围。',
  state:'规范建设状态',stateText:'主仓库正在整理正式产品架构、协议契约与开发路线图。Payment Binding、Evidence Manifest、Canonicalization、签名域分离、版本兼容与测试向量需要在实现前完成规范冻结。旧 Protocol 子仓库不是新协议的默认规范来源。当前尚无已批准的 Receipt JSON Schema、Canonicalization、Hash / Signature 规范或跨语言测试向量；因此官网不展示伪造的正式 Receipt 样例。',
  docs:'查看产品架构规范',metaTitle:'开放协议',metaDescription:'了解 CloudChainPay 如何分离支付意图、链上证据、确定性验证和可移植收据。'
 }:{
  eyebrow:'OPEN PROTOCOL',title:'Verification should outlast the platform.',
  intro:'The CloudChainPay protocol layer defines portable payment claims, evidence references, verification rules and receipt formats. Hosted services may collect and compute data, but must not become the sole interpreter of historical payment proofs.',
  stages:[
   ['Payment Intent','Expected payment','Describes merchant, network, asset, amount, recipient conditions, validity window and authorization context.',FileCheck2],
   ['Evidence','On-chain facts','References inspectable transactions, blocks, logs and data sources with explicit network identifiers.',Link2],
   ['Verification','Deterministic checks','Applies versioned rules to bind intent to chain evidence. Insufficient evidence must return INDETERMINATE.',ShieldCheck],
   ['Receipt','Portable record','Carries verification claims, rule versions, evidence references and issuer information for third-party review.',CheckCircle2]
  ],
  boundaries:'Trust boundaries',b1:'A Receipt signature proves issuer attribution and content integrity; it does not automatically prove that an on-chain fact is true.',b2:'A Registry may record claims, identities and authorization references, but cannot replace verification of transfers on external chains.',b3:'Offline-verifiable steps must not depend on the official API. RPC-dependent checks must disclose data sources and verification scope.',
  state:'Specification status',stateText:'The main repository is consolidating the product architecture, protocol contracts and development roadmap. Payment Binding, Evidence Manifest, canonicalization, signature domain separation, version compatibility and test vectors must be frozen before implementation. The legacy Protocol repository is not the default specification source for the new architecture. No approved Receipt JSON Schema, canonicalization, hash/signature specification or cross-language test vectors exist yet; the website therefore does not publish an invented formal Receipt example.',
  docs:'Read the product architecture',metaTitle:'Open Protocol',metaDescription:'How CloudChainPay separates payment intent, on-chain evidence, deterministic verification and portable receipts.'
 };
 return <><SiteHeader/><main id="main-content" className="container min-h-[70vh] py-20 sm:py-28">
  <header className="max-w-4xl"><p className="v1-kicker">{c.eyebrow}</p><h1 className="mt-5 text-4xl font-semibold tracking-[-.05em] sm:text-6xl">{c.title}</h1><p className="muted mt-7 max-w-3xl text-lg leading-8">{c.intro}</p></header>
  <section className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4">{c.stages.map(([name,title,desc,Icon],i)=>{const I=Icon as typeof FileCheck2;return <Card key={name as string} className="h-full"><CardHeader><div className="flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-300"><I size={22}/></span><span className="text-xs font-semibold text-[var(--muted)]">0{i+1}</span></div><CardTitle className="pt-5 text-xl">{name as string}</CardTitle><Badge variant="secondary">{title as string}</Badge><CardDescription>{desc as string}</CardDescription></CardHeader></Card>})}</section>
  <section className="mt-16"><h2 className="text-2xl font-semibold">{c.boundaries}</h2><div className="mt-6 grid gap-3 lg:grid-cols-3">{[c.b1,c.b2,c.b3].map((item,i)=><Card key={item} className="h-full p-6"><CardHeader className="p-0"><Badge variant="secondary">BOUNDARY 0{i+1}</Badge><CardDescription className="pt-3 leading-7">{item}</CardDescription></CardHeader></Card>)}</div></section>
  <Alert role="note" className="mt-14 border-amber-500/20 bg-amber-500/5"><ShieldCheck size={18} className="text-amber-600"/><AlertTitle><h2 className="font-semibold">{c.state}</h2></AlertTitle><AlertDescription><p className="leading-7">{c.stateText}</p><a href="https://github.com/34176454611/cloudchainpay/blob/docs/decentralization-product-review/docs/PRODUCT_ARCHITECTURE.md" target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-orange-700 dark:text-orange-300">{c.docs}<ArrowUpRight size={15}/></a></AlertDescription></Alert>
  <div className="mt-10"><Link href="/" className="text-sm font-semibold text-orange-600 hover:underline">← CloudChainPay</Link></div>
 </main></>;
}
