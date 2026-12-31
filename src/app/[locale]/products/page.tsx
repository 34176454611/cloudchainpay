import type {Metadata} from 'next';
import {getTranslations} from 'next-intl/server';
import {ArrowUpRight,Blocks,Layers3,Users} from 'lucide-react';
import {SiteHeader} from '@/components/site-header';
import {Link} from '@/i18n/navigation';

export async function generateMetadata():Promise<Metadata>{const t=await getTranslations('productsPage');const locale=(await import('next-intl/server')).getLocale;const currentLocale=await locale();const path=currentLocale==='en'?'/products':'/zh-CN/products';const title=t('metaTitle');const description=t('metaDescription');return {title,description,alternates:{canonical:path,languages:{en:'/products','zh-CN':'/zh-CN/products'}},openGraph:{title,description,url:path,locale:currentLocale==='zh-CN'?'zh_CN':'en_US',alternateLocale:currentLocale==='zh-CN'?['en_US']:['zh_CN']},twitter:{card:'summary_large_image',title,description}};}

export default async function ProductsPage(){
 const t=await getTranslations('productsPage');
 const cards=[
  {icon:Layers3,title:t('apiTitle'),desc:t('apiDesc'),status:t('statusAvailable'),href:'https://github.com/34176454611/cloudchainpay-api'},
  {icon:Blocks,title:t('portalTitle'),desc:t('portalDesc'),status:t('statusAvailable'),href:'https://github.com/34176454611/cloudchainpay-merchant'},
  {icon:Users,title:t('p2pTitle'),desc:t('p2pDesc'),status:t('statusPlanned'),href:null}
 ];
 return <><SiteHeader/><main id="main-content" className="container min-h-[70vh] py-20 sm:py-28"><div className="max-w-3xl"><div className="text-xs font-semibold tracking-[.18em] text-blue-500">{t('eyebrow')}</div><h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">{t('title')}</h1><p className="muted mt-6 text-lg leading-8">{t('intro')}</p></div><div className="mt-14 grid gap-5 lg:grid-cols-3">{cards.map(({icon:Icon,title,desc,status,href})=><article key={title} className="surface rounded-2xl p-7"><div className="flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-xl bg-blue-500/10 text-blue-500"><Icon size={22}/></span><span className="rounded-full border px-3 py-1 text-xs muted" style={{borderColor:'var(--line)'}}>{status}</span></div><h2 className="mt-8 text-xl font-semibold">{title}</h2><p className="muted mt-3 min-h-28 text-sm leading-7">{desc}</p>{href&&<a href={href} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:underline">{title}<ArrowUpRight size={16}/></a>}</article>)}</div><aside className="mt-12 rounded-2xl border p-7 sm:p-9" style={{borderColor:'var(--line)',background:'color-mix(in srgb,var(--surface) 70%,var(--bg))'}}><h2 className="text-xl font-semibold">{t('noteTitle')}</h2><p className="muted mt-3 max-w-4xl text-sm leading-7">{t('note')}</p></aside><div className="mt-12"><Link href="/" className="text-sm font-semibold text-blue-600 hover:underline">← CloudChainPay</Link></div></main></>;
}
