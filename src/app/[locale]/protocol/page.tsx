import type {Metadata} from 'next';
import {getTranslations} from 'next-intl/server';
import {ArrowUpRight,CheckCircle2,FileCheck2,Network,ShieldCheck} from 'lucide-react';
import {SiteHeader} from '@/components/site-header';
import {Link} from '@/i18n/navigation';

export async function generateMetadata():Promise<Metadata>{const t=await getTranslations('protocolPage');return {title:t('metaTitle'),description:t('metaDescription')};}

export default async function ProtocolPage(){
 const t=await getTranslations('protocolPage');
 const stages=[{icon:FileCheck2,title:t('intentTitle'),desc:t('intentDesc')},{icon:Network,title:t('evidenceTitle'),desc:t('evidenceDesc')},{icon:CheckCircle2,title:t('receiptTitle'),desc:t('receiptDesc')}];
 return <><SiteHeader/><main id="main-content" className="container min-h-[70vh] py-20 sm:py-28"><div className="max-w-3xl"><div className="text-xs font-semibold tracking-[.18em] text-blue-500">{t('eyebrow')}</div><h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">{t('title')}</h1><p className="muted mt-6 text-lg leading-8">{t('intro')}</p></div><div className="mt-14 grid gap-4 md:grid-cols-3">{stages.map(({icon:Icon,title,desc},i)=><article key={title} className="surface rounded-2xl p-7"><div className="flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-xl bg-blue-500/10 text-blue-500"><Icon size={22}/></span><span className="muted text-xs">0{i+1}</span></div><h2 className="mt-8 text-xl font-semibold">{title}</h2><p className="muted mt-3 text-sm leading-7">{desc}</p></article>)}</div><section className="mt-12 grid gap-5 lg:grid-cols-2"><article className="surface rounded-2xl p-8"><ShieldCheck className="text-blue-500" size={25}/><h2 className="mt-5 text-xl font-semibold">{t('registryTitle')}</h2><p className="muted mt-3 text-sm leading-7">{t('registryDesc')}</p></article><article className="surface rounded-2xl p-8"><div className="text-xs font-semibold tracking-[.16em] text-blue-500">STATUS / V0.x</div><h2 className="mt-5 text-xl font-semibold">{t('statusTitle')}</h2><p className="muted mt-3 text-sm leading-7">{t('statusDesc')}</p><a href="https://github.com/34176454611/cloudchainpay-protocol" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:underline">Protocol repository<ArrowUpRight size={16}/></a></article></section><div className="mt-12"><Link href="/" className="text-sm font-semibold text-blue-600 hover:underline">← CloudChainPay</Link></div></main></>;
}
