'use client';

import {ArrowUpRight,Globe2,Menu,Moon,Sun,X} from 'lucide-react';
import {useLocale,useTranslations} from 'next-intl';
import {useTheme} from 'next-themes';
import {usePathname,useRouter,Link} from '@/i18n/navigation';
import {useEffect,useRef,useState} from 'react';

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
  <Link href="/protocol" aria-current={pathname==='/protocol'?'page':undefined} onClick={()=>setOpen(false)} className="muted transition-colors hover:text-[var(--fg)]">{t('ecosystem')}</Link>
  <Link href="/developers" aria-current={pathname==='/developers'?'page':undefined} onClick={()=>setOpen(false)} className="muted transition-colors hover:text-[var(--fg)]">{t('developers')}</Link>
  <Link href="/about" aria-current={pathname==='/about'?'page':undefined} onClick={()=>setOpen(false)} className="muted transition-colors hover:text-[var(--fg)]">{t('about')}</Link>
  <Link href="/security" aria-current={pathname==='/security'?'page':undefined} onClick={()=>setOpen(false)} className="muted transition-colors hover:text-[var(--fg)]">{t('security')}</Link>
  <Link href="/roadmap" aria-current={pathname==='/roadmap'?'page':undefined} onClick={()=>setOpen(false)} className="muted transition-colors hover:text-[var(--fg)]">{t('roadmap')}</Link>
 </>;
 const productLinks=locale==='zh-CN'?[
  ['开放协议','protocol'],['独立验证器','independent-verifier'],['支付基础设施','payment-infrastructure'],['商户与收银台','merchant-checkout'],['开发者生态','developer-ecosystem'],['官方网站','official-website']
 ]:[
  ['Protocol','protocol'],['Independent Verifier','independent-verifier'],['Payment Infrastructure','payment-infrastructure'],['Merchant & Checkout','merchant-checkout'],['Developer Ecosystem','developer-ecosystem'],['Official Website','official-website']
 ];
 return <header className="sticky top-0 z-50 border-b backdrop-blur-xl" style={{background:'color-mix(in srgb,var(--bg) 90%,transparent)',borderColor:'var(--line)'}}>
  <a href="#main-content" className="sr-only z-[60] rounded-md bg-orange-600 px-4 py-2 text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-3">{t('skipToMain')}</a>
  <div className="container flex h-[76px] items-center justify-between gap-2">
   <Link href="/" className="flex shrink-0 items-center gap-2"><span className="grid h-9 w-9 place-items-center rounded-xl bg-orange-600 text-sm font-bold text-white">C</span><span className="hidden min-[360px]:inline text-[15px] font-semibold tracking-tight sm:text-[17px]">CloudChainPay</span></Link>
   <nav aria-label={t('primaryNavigation')} className="hidden h-full items-center gap-5 text-xs xl:flex">
    <div className="group relative flex h-full items-center"><Link href="/products" aria-label={t('platform')} aria-current={pathname==='/products'?'page':undefined} className="inline-flex items-center gap-1.5 muted transition-colors hover:text-[var(--fg)]">{t('platform')}<span aria-hidden="true" className="text-[10px]">▾</span></Link>
     <div className="invisible absolute left-0 top-full z-50 w-[330px] translate-y-2 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-3 opacity-0 shadow-2xl shadow-slate-950/10 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100" role="group" aria-label={locale==='zh-CN'?'产品菜单':'Product links'}>
      <p className="px-3 pb-2 pt-1 text-[10px] font-semibold tracking-[.16em] text-[var(--muted)]">{locale==='zh-CN'?'产品体系':'PRODUCT ARCHITECTURE'}</p>
      {productLinks.map(([label,slug])=><a key={slug} href={`${prefix}/products#${slug}`} className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-orange-500/5 focus-visible:bg-orange-500/5"><span>{label}</span><ArrowUpRight size={14} className="text-[var(--muted)]"/></a>)}
     </div>
    </div>
    {navigation}
   </nav>
   <div className="flex shrink-0 items-center gap-2">
    <button type="button" onClick={switchLocale} aria-label={`${t('switchLanguage')} ${locale==='en'?'简体中文':'English'}`} className="inline-flex h-10 items-center gap-2 rounded-lg border px-2 text-sm transition-colors hover:bg-orange-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500" style={{borderColor:'var(--line)'}}><Globe2 size={16}/><span className="sm:hidden">{locale==='en'?'中文':'EN'}</span><span className="hidden sm:inline">{locale==='en'?'简体中文':'English'}</span></button>
    <button type="button" onClick={toggleTheme} aria-label={t('toggleTheme')} aria-pressed={theme==='dark'} className="grid h-10 w-10 place-items-center rounded-lg border transition-colors hover:bg-orange-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500" style={{borderColor:'var(--line)'}}>{theme==='dark'?<Sun size={17}/>:<Moon size={17}/>}</button>
    <button ref={menuButtonRef} type="button" onClick={()=>setOpen(value=>!value)} aria-label={open?t('closeMenu'):t('openMenu')} aria-expanded={open} aria-controls="mobile-navigation" className="grid h-10 w-10 place-items-center rounded-lg border transition-colors hover:bg-orange-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 xl:hidden" style={{borderColor:'var(--line)'}}>{open?<X size={18}/>:<Menu size={18}/>}</button>
   </div>
  </div>
  <nav id="mobile-navigation" aria-label={t('primaryNavigation')} hidden={!open} className={`container ${open?'flex':'hidden'} flex-col gap-4 border-t py-5 text-sm xl:hidden`} style={{borderColor:'var(--line)'}}><Link href="/products" onClick={()=>setOpen(false)} className="muted">{t('platform')}</Link>{navigation}{productLinks.map(([label,slug])=><a key={slug} aria-label={locale==='zh-CN'?`${label}产品入口`:`${label} product section`} href={`${prefix}/products#${slug}`} onClick={()=>setOpen(false)} className="muted pl-3 text-xs">{label}</a>)}</nav>
 </header>;
}
