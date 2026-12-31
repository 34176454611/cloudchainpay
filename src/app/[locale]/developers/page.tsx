import type {Metadata} from 'next';
import {getTranslations} from 'next-intl/server';
import {ArrowUpRight,BookOpen,Code2,Layers3} from 'lucide-react';
import {SiteHeader} from '@/components/site-header';
import {Link} from '@/i18n/navigation';

export async function generateMetadata():Promise<Metadata>{const t=await getTranslations('developersPage');return {title:t('metaTitle'),description:t('metaDescription')};}

export default async function DevelopersPage(){
 const t=await getTranslations('developersPage');
 const repos=[{icon:Code2,title:t('apiTitle'),desc:t('apiDesc'),href:'https://github.com/34176454611/cloudchainpay-api'},{icon:BookOpen,title:t('protocolTitle'),desc:t('protocolDesc'),href:'https://github.com/34176454611/cloudchainpay-protocol'},{icon:Layers3,title:t('portalTitle'),desc:t('portalDesc'),href:'https://github.com/34176454611/cloudchainpay-merchant'}];
 const steps=[t('step1'),t('step2'),t('step3'),t('step4')];
 return <><SiteHeader/><main id="main-content" className="container min-h-[70vh] py-20 sm:py-28"><div className="max-w-3xl"><div className="text-xs font-semibold tracking-[.18em] text-blue-500">{t('eyebrow')}</div><h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">{t('title')}</h1><p className="muted mt-6 text-lg leading-8">{t('intro')}</p></div><div className="mt-14 grid gap-4 md:grid-cols-3">{repos.map(({icon:Icon,title,desc,href})=><a key={title} href={href} target="_blank" rel="noreferrer" className="surface group rounded-2xl p-7 transition-transform hover:-translate-y-1"><Icon size={23} className="text-blue-500"/><h2 className="mt-7 text-lg font-semibold">{title}</h2><p className="muted mt-3 text-sm leading-7">{desc}</p><ArrowUpRight size={17} className="muted mt-6 group-hover:text-blue-500"/></a>)}</div><section className="mt-16 max-w-3xl"><h2 className="text-2xl font-semibold">{t('quickstartTitle')}</h2><ol className="mt-7 space-y-4">{steps.map((step,i)=><li key={step} className="surface flex gap-4 rounded-xl p-5"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-blue-500/10 text-sm font-semibold text-blue-600">{i+1}</span><p className="muted self-center text-sm leading-7">{step}</p></li>)}</ol></section><aside className="mt-10 rounded-2xl border p-7 text-sm leading-7" style={{borderColor:'var(--line)'}}>{t('caution')}</aside><div className="mt-12"><Link href="/" className="text-sm font-semibold text-blue-600 hover:underline">← CloudChainPay</Link></div></main></>;
}
