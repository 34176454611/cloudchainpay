import type {Metadata} from 'next';
import '../globals.css';
import {NextIntlClientProvider,hasLocale} from 'next-intl';
import {getMessages} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing} from '@/i18n/routing';
import {ThemeProvider} from '@/components/theme-provider';
import {Toaster} from '@/components/ui/sonner';

export function generateStaticParams(){
  return routing.locales.map(locale=>({locale}));
}

export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{
  const {locale}=await params;
  if(!hasLocale(routing.locales,locale))notFound();
  const isChinese=locale==='zh-CN';
  const title=isChinese?'可验证的 Web3 支付':'Verifiable Web3 Payments';
  const description=isChinese
    ?'面向 Web3 支付的开放验证基础设施，支持结构化支付意图、可移植收据与商户自主身份。'
    :'Open infrastructure for verifiable Web3 payments, structured payment intents, portable receipts, and merchant-controlled identity.';
  return {
    metadataBase:new URL('https://cloudchainpay.com'),
    title:{default:isChinese?'可验证的 Web3 支付 | CloudChainPay':'Verifiable Web3 Payments | CloudChainPay',template:'%s | CloudChainPay'},
    description,
    alternates:{canonical:isChinese?'/zh-CN/':'/',languages:{en:'/', 'zh-CN':'/zh-CN/'}},
    openGraph:{type:'website',siteName:'CloudChainPay',title,description,url:isChinese?'/zh-CN/':'/',locale:isChinese?'zh_CN':'en_US',alternateLocale:isChinese?['en_US']:['zh_CN']},
    twitter:{card:'summary_large_image',title,description}
  };
}

export default async function LocaleLayout({children,params}:{children:React.ReactNode;params:Promise<{locale:string}>}){
  const {locale}=await params;
  if(!hasLocale(routing.locales,locale))notFound();
  const messages=await getMessages();
  return <html lang={locale} suppressHydrationWarning><body><NextIntlClientProvider messages={messages}><ThemeProvider>{children}<Toaster position="bottom-right" richColors closeButton/></ThemeProvider></NextIntlClientProvider></body></html>;
}
