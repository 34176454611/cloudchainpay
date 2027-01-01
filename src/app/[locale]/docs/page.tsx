import type {Metadata} from 'next';
import {getLocale} from 'next-intl/server';
import {ArrowUpRight,BookOpen,ShieldCheck} from 'lucide-react';
import {SiteHeader} from '@/components/site-header';
import {Link} from '@/i18n/navigation';
import {DocsIndex} from '@/components/docs-index';
import {Accordion,AccordionContent,AccordionItem,AccordionTrigger} from '@/components/primitives';
export async function generateMetadata():Promise<Metadata>{
 const zh=(await getLocale())==='zh-CN',title=zh?'文档中心':'Documentation',description=zh?'CloudChainPay 产品、协议、验证、API、安全与部署文档。':'CloudChainPay product, protocol, verification, API, security and operations documentation.';
 return {title,description,alternates:{canonical:zh?'/zh-CN/docs':'/docs',languages:{en:'/docs','zh-CN':'/zh-CN/docs'}},openGraph:{title,description},twitter:{card:'summary_large_image',title,description}};
}
export default async function DocsPage(){
 const locale=(await getLocale())==='zh-CN'?'zh-CN':'en',zh=locale==='zh-CN';
 return <><SiteHeader/><main id="main-content" className="container min-h-[70vh] py-16 sm:py-24">
  <header className="max-w-4xl"><p className="v1-kicker">{zh?'CLOUDCHAINPAY 文档中心':'CLOUDCHAINPAY DOCUMENTATION'}</p><h1 className="mt-5 text-4xl font-semibold tracking-[-.05em] sm:text-6xl">{zh?'理解协议，构建集成，独立验证。':'Understand the protocol. Build integrations. Verify independently.'}</h1><p className="muted mt-6 max-w-3xl text-base leading-8 sm:text-lg">{zh?'这里集中介绍 CloudChainPay 的产品边界、开放协议、支付证据、验证规则与开发资源。文档状态会明确标注；尚未发布的接口或 SDK 不会被描述为可用。':'A central guide to CloudChainPay products, open protocol, payment evidence, verification rules and developer resources. Documentation status is explicit; unreleased interfaces and SDKs are not presented as available.'}</p><div className="mt-7 flex flex-wrap gap-3"><Link href="/developers" className="inline-flex h-12 items-center gap-2 rounded-xl bg-blue-600 px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">{zh?'开发者资源':'Developer resources'}<ArrowUpRight size={15}/></Link><Link href="/protocol" className="inline-flex h-12 items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-6 text-sm font-semibold text-[var(--fg)] transition-colors hover:bg-[var(--accent-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">{zh?'协议概览':'Protocol overview'}<BookOpen size={15}/></Link></div></header>
  <DocsIndex locale={locale}/>
  <section id="history-faq" className="mt-16 max-w-4xl" aria-labelledby="history-faq-title">
   <p className="v1-kicker">{zh?'支付历史与独立验证':'PAYMENT HISTORY & INDEPENDENT VERIFICATION'}</p>
   <h2 id="history-faq-title" className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{zh?'平台退出后，哪些能力仍然成立？':'What remains verifiable if the platform goes away?'}</h2>
   <Accordion type="single" collapsible className="mt-6 w-full">
    <AccordionItem value="history">
     <AccordionTrigger>{zh?'CloudChainPay 停止运营后，我还能查询历史支付吗？':'Can I still look up historical payments if CloudChainPay shuts down?'}</AccordionTrigger>
     <AccordionContent>{zh?'可以查询公共区块链上的交易，也可以导入自己保存的 Payment Intent、Receipt 和订单记录。商户和付款方应自行备份业务关联数据；未备份的私有数据库内容无法保证恢复。':'Public blockchain transactions remain queryable, and users can import their own Payment Intents, Receipts and order records. Merchants and payers must retain their business bindings; unbacked private database contents cannot be guaranteed recoverable.'}</AccordionContent>
    </AccordionItem>
    <AccordionItem value="offline">
     <AccordionTrigger>{zh?'离线验证收据是否等于重新验证链上付款？':'Does offline receipt verification prove the on-chain payment?'}</AccordionTrigger>
     <AccordionContent>{zh?'不等于。离线验签检查收据的签发者、签名和内容完整性；要确认真实付款，验证者仍需通过独立数据源重新取得并核验链上交易证据。':'No. Offline signature verification checks the issuer, signature and receipt integrity. To establish the on-chain payment facts, a verifier must independently retrieve and validate the referenced transaction evidence.'}</AccordionContent>
    </AccordionItem>
    <AccordionItem value="conflict">
     <AccordionTrigger>{zh?'如果 RPC 数据源给出冲突结果怎么办？':'What happens when RPC sources disagree?'}</AccordionTrigger>
     <AccordionContent>{zh?'证据冲突或不足时必须返回 INDETERMINATE，不得将其提升为 VERIFIED。验证结果应保留规则版本、证据来源和不确定原因。':'Insufficient or conflicting evidence must return INDETERMINATE, never VERIFIED. The result should preserve the rule version, evidence provenance and reason for uncertainty.'}</AccordionContent>
    </AccordionItem>
   </Accordion>
  </section>
  <aside className="mt-14 grid gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8"><div><div className="flex items-center gap-2"><ShieldCheck className="text-blue-600 dark:text-blue-300" size={19}/><h2 className="font-semibold">{zh?'文档与实现状态':'Documentation and implementation status'}</h2></div><p className="muted mt-3 max-w-3xl text-sm leading-7">{zh?'协议与接口以主仓库批准的规范为准。API MVP、SDK、Webhook、CLI 和独立验证器均按真实实现状态标注；示意流程不代表已部署的生产网络。':'Approved specifications in the main repository are authoritative. API MVP, SDKs, webhooks, CLI and independent verifier resources are labeled according to implementation evidence. Conceptual flows do not imply a deployed production network.'}</p></div><a href="https://github.com/34176454611/cloudchainpay" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 dark:text-blue-300">{zh?'GitHub 文档源':'GitHub source'}<ArrowUpRight size={15}/></a></aside>
 </main></>;
}
