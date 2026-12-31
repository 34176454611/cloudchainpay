'use client';

import {ArrowUpRight,Globe2,Menu,Moon,Sun,X} from 'lucide-react';
import {useLocale,useTranslations} from 'next-intl';
import {useTheme} from 'next-themes';
import {usePathname,useRouter,Link} from '@/i18n/navigation';
import {useEffect,useRef,useState} from 'react';

const productLinks=[
 {id:'01',slug:'p2p-payment',en:'P2P Payment',zh:'P2P 支付',enDesc:'Direct wallet-to-wallet payments.',zhDesc:'个人之间的点对点钱包支付。',stage:'planned'},
 {id:'02',slug:'merchant-payments',en:'Merchant Payments',zh:'商户支付',enDesc:'Merchant checkout, orders and payment operations.',zhDesc:'商户收款、结账、订单与支付管理。',stage:'partial'},
 {id:'11',slug:'payment-explorer',en:'Payment Explorer',zh:'支付浏览器',enDesc:'Explore payment requests, transactions and proofs.',zhDesc:'查看支付请求、链上交易与付款证明。',stage:'planned'}
] as const;

export function SiteHeader(){
 const t=useTranslations('nav');
 const locale=useLocale();
 const {theme,setTheme}=useTheme();
 const router=useRouter();
 const pathname=usePathname();
 const [open,setOpen]=useState(false);
 const menuButtonRef=useRef<HTMLButtonElement>(null);
 const prefix=locale==='zh-CN'?'/zh-CN':'';
 useEffect(()=>{if(!open)return;function onKeyDown(event:KeyboardEvent){if(event.key==='Escape'){setOpen(false);menuButtonRef.current?.focus();}}window.addEventListener('keydown',onKeyDown);return ()=>window.removeEventListener('keydown',onKeyDown);},[open]);
 function switchLocale(){setOpen(false);router.replace(pathname,{locale:locale==='en'?'zh-CN':'en'});}
 function toggleTheme(){setTheme(theme==='dark'?'light':'dark');}
 const navigation=<>
  <Link href="/docs" aria-current={pathname.startsWith("/docs")?"page":undefined} onClick={()=>setOpen(false)} className="muted transition-colors hover:text-[var(--fg)]">{t("docs")}</Link>
  <Link href="/developers" aria-current={pathname==='/developers'?'page':undefined} onClick={()=>setOpen(false)} className="muted transition-colors hover:text-[var(--fg)]">{t('developers')}</Link>
  <Link href="/protocol" aria-current={pathname==='/protocol'?'page':undefined} onClick={()=>setOpen(false)} className="muted transition-colors hover:text-[var(--fg)]">{t('ecosystem')}</Link>
  <Link href="/security" aria-current={pathname==='/security'?'page':undefined} onClick={()=>setOpen(false)} className="muted transition-colors hover:text-[var(--fg)]">{t('security')}</Link>
  <Link href="/roadmap" aria-current={pathname==='/roadmap'?'page':undefined} onClick={()=>setOpen(false)} className="muted transition-colors hover:text-[var(--fg)]">{t('roadmap')}</Link>
 </>;
 return <header className="sticky top-0 z-50 border-b backdrop-blur-xl" style={{background:'color-mix(in srgb,var(--bg) 90%,transparent)',borderColor:'var(--line)'}}>
  <a href="#main-content" className="sr-only z-[60] rounded-md bg-blue-600 px-4 py-2 text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-3">{t('skipToMain')}</a>
  <div className="container flex h-[76px] items-center justify-between gap-2">
   <Link href="/" className="flex shrink-0 items-center gap-2"><span className="grid h-9 w-9 place-items-center rounded-xl bg-blue-600 text-sm font-bold text-white">C</span><span className="hidden min-[360px]:inline text-[15px] font-semibold tracking-tight sm:text-[17px]">CloudChainPay</span></Link>
   <nav aria-label={t('primaryNavigation')} className="hidden h-full items-center gap-5 text-xs xl:flex">
    <div className="group relative flex h-full items-center">
     <Link href="/products" aria-label={t('platform')} aria-current={pathname==='/products'?'page':undefined} className="inline-flex items-center gap-1.5 muted transition-colors hover:text-[var(--fg)]">{t('platform')}<span aria-hidden="true" className="text-[10px]">▾</span></Link>
     <div className="invisible absolute left-1/2 top-full z-50 w-[min(92vw,620px)] -translate-x-1/2 translate-y-2 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 opacity-0 shadow-2xl shadow-slate-950/10 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100" role="group" aria-label={locale==='zh-CN'?'产品菜单':'Product menu'}>
      <div className="flex items-end justify-between gap-4 px-2 pb-3">
       <div><p className="text-[10px] font-semibold tracking-[.16em] text-[var(--muted)]">{locale==='zh-CN'?'面向用户的产品':'USER-FACING PRODUCTS'}</p><p className="mt-1 text-sm font-semibold">{locale==='zh-CN'?'三种使用场景，共享同一验证底座':'Three experiences. One shared verification foundation.'}</p></div>
       <span className="hidden text-[10px] text-[var(--muted)] sm:block">{locale==='zh-CN'?'产品入口':'PRODUCTS'}</span>
      </div>
      <div className="grid gap-2 sm:grid-cols-3">
       {productLinks.map(item=><a key={item.id} href={`${prefix}/products#${item.slug}`} className="group/item rounded-xl border border-transparent p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--line)] hover:bg-blue-500/[.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
        <div className="flex items-center justify-between"><span className="text-[11px] font-semibold tracking-wide text-[var(--muted)]">{item.id}</span><span className={`rounded-full px-2 py-0.5 text-[9px] font-medium ${item.stage==='partial'?'bg-amber-500/10 text-amber-700 dark:text-amber-300':'bg-[var(--line)] text-[var(--muted)]'}`}>{locale==='zh-CN'?(item.stage==='partial'?'部分实现':'规划中'):(item.stage==='partial'?'Partial':'Planned')}</span></div>
        <p className="mt-3 text-sm font-semibold">{locale==='zh-CN'?item.zh:item.en}</p>
        <p className="mt-1 min-h-[40px] text-[11px] leading-5 text-[var(--muted)]">{locale==='zh-CN'?item.zhDesc:item.enDesc}</p>
        <span className="mt-3 inline-flex items-center gap-1 text-[10px] font-semibold text-blue-600 dark:text-blue-400">{locale==='zh-CN'?'了解产品':'Explore'}<ArrowUpRight size={12}/></span>
       </a>)}
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] px-2 pt-3">
       <p className="text-[10px] text-[var(--muted)]">{locale==='zh-CN'?'协议、开发者工具与基础设施属于独立架构层。':'Protocol, developer tools and infrastructure have separate architecture boundaries.'}</p>
       <Link href="/products" className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400">{locale==='zh-CN'?'查看完整生态架构':'View ecosystem architecture'}<ArrowUpRight size={13}/></Link>
      </div>
     </div>
    </div>
    {navigation}
   </nav>
   <div className="flex shrink-0 items-center gap-2">
    <button type="button" onClick={switchLocale} aria-label={`${t('switchLanguage')} ${locale==='en'?'简体中文':'English'}`} className="inline-flex h-10 items-center gap-2 rounded-lg border px-2 text-sm transition-colors hover:bg-blue-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" style={{borderColor:'var(--line)'}}><Globe2 size={16}/><span className="sm:hidden">{locale==='en'?'中文':'EN'}</span><span className="hidden sm:inline">{locale==='en'?'简体中文':'English'}</span></button>
    <button type="button" onClick={toggleTheme} aria-label={t('toggleTheme')} aria-pressed={theme==='dark'} className="grid h-10 w-10 place-items-center rounded-lg border transition-colors hover:bg-blue-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" style={{borderColor:'var(--line)'}}>{theme==='dark'?<Sun size={17}/>:<Moon size={17}/>}</button>
    <button ref={menuButtonRef} type="button" onClick={()=>setOpen(value=>!value)} aria-label={open?t('closeMenu'):t('openMenu')} aria-expanded={open} aria-controls="mobile-navigation" className="grid h-10 w-10 place-items-center rounded-lg border transition-colors hover:bg-blue-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 xl:hidden" style={{borderColor:'var(--line)'}}>{open?<X size={18}/>:<Menu size={18}/>}</button>
   </div>
  </div>
  <nav id="mobile-navigation" aria-label={t('primaryNavigation')} hidden={!open} className={`container ${open?'flex':'hidden'} flex-col gap-4 border-t py-5 text-sm xl:hidden`} style={{borderColor:'var(--line)'}}>
   <Link href="/products" onClick={()=>setOpen(false)} className="muted">{t('platform')}</Link>
   {productLinks.map(item=><Link key={item.id} href={`/products#${item.slug}`} onClick={()=>setOpen(false)} className="muted pl-3 text-xs">{locale==='zh-CN'?item.zh:item.en}</Link>)}
   {navigation}
  </nav>
 </header>;
}
