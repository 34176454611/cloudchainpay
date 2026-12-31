'use client';

import {Globe2,Menu,Moon,Sun,X} from 'lucide-react';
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

  useEffect(()=>{if(!open)return;function onKeyDown(event:KeyboardEvent){if(event.key==='Escape'){setOpen(false);menuButtonRef.current?.focus();}}window.addEventListener('keydown',onKeyDown);return ()=>window.removeEventListener('keydown',onKeyDown);},[open]);

  function switchLocale(){
    setOpen(false);
    router.replace(pathname,{locale:locale==='en'?'zh-CN':'en'});
  }

  function toggleTheme(){
    setTheme(theme==='dark'?'light':'dark');
  }

  const navigation=(
    <>
      <Link href="/products" onClick={()=>setOpen(false)} className="muted transition-colors hover:text-[var(--fg)]">{t('platform')}</Link>
      <Link href="/protocol" onClick={()=>setOpen(false)} className="muted transition-colors hover:text-[var(--fg)]">{t('ecosystem')}</Link>
      <Link href="/developers" onClick={()=>setOpen(false)} className="muted transition-colors hover:text-[var(--fg)]">{t('developers')}</Link>
    </>
  );

  return (
    <header className="site-header sticky top-0 z-50 border-b backdrop-blur-xl" style={{background:'color-mix(in srgb,var(--bg) 88%,transparent)',borderColor:'var(--line)'}}>
      <a href="#main-content" className="sr-only z-[60] rounded-md bg-blue-600 px-4 py-2 text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-3">
        {t('skipToMain')}
      </a>
      <div className="container flex h-[76px] items-center justify-between gap-5">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label={t('home')}>
          <span className="site-brand__mark grid h-9 w-9 place-items-center rounded-xl bg-blue-600 text-sm font-bold text-white">C</span>
          <span className="text-[17px] font-semibold tracking-tight">CloudChainPay</span>
        </Link>
        <nav aria-label={t('primaryNavigation')} className="site-nav hidden items-center gap-8 text-sm md:flex">{navigation}</nav>
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" onClick={switchLocale} aria-label={t('switchLanguage')} className="inline-flex h-10 items-center gap-2 rounded-lg border px-3 text-sm transition-colors hover:bg-blue-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" style={{borderColor:'var(--line)'}}>
            <Globe2 size={16}/><span>{locale==='en'?'简体中文':'English'}</span>
          </button>
          <button type="button" onClick={toggleTheme} aria-label={t('toggleTheme')} className="grid h-10 w-10 place-items-center rounded-lg border transition-colors hover:bg-blue-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" style={{borderColor:'var(--line)'}}>
            {theme==='dark'?<Sun size={17}/>:<Moon size={17}/>}
          </button>
          <button ref={menuButtonRef} type="button" onClick={()=>setOpen(value=>!value)} aria-label={open?t('closeMenu'):t('openMenu')} aria-expanded={open} aria-controls="mobile-navigation" className="grid h-10 w-10 place-items-center rounded-lg border transition-colors hover:bg-blue-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 md:hidden" style={{borderColor:'var(--line)'}}>
            {open?<X size={18}/>:<Menu size={18}/>}
          </button>
        </div>
      </div>
      {open&&<nav id="mobile-navigation" aria-label={t('primaryNavigation')} className="mobile-nav container flex flex-col gap-4 border-t py-5 text-sm md:hidden" style={{borderColor:'var(--line)'}}>{navigation}</nav>}
    </header>
  );
}