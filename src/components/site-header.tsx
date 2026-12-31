"use client";

import {ArrowUpRight,Globe2,Menu,Moon,Sun} from "lucide-react";
import {useLocale,useTranslations} from "next-intl";
import {useTheme} from "next-themes";
import {Link,usePathname,useRouter} from "@/i18n/navigation";
import {Button} from "@/components/ui/button";
import {DropdownMenu,DropdownMenuContent,DropdownMenuItem,DropdownMenuTrigger} from "@/components/ui/dropdown-menu";
import {NavigationMenu,NavigationMenuContent,NavigationMenuItem,NavigationMenuLink,NavigationMenuList,NavigationMenuTrigger} from "@/components/ui/navigation-menu";
import {Sheet,SheetClose,SheetContent,SheetHeader,SheetTitle,SheetTrigger} from "@/components/ui/sheet";
import {Tooltip,TooltipContent,TooltipProvider,TooltipTrigger} from "@/components/ui/tooltip";

const productLinks=[
 {id:"01",slug:"p2p-payment",en:"P2P Payment",zh:"P2P 支付",enDesc:"Direct wallet-to-wallet payments.",zhDesc:"个人之间的点对点钱包支付。",stage:"planned"},
 {id:"02",slug:"merchant-payments",en:"Merchant Payments",zh:"商户支付",enDesc:"Merchant checkout, orders and payment operations.",zhDesc:"商户收款、结账、订单与支付管理。",stage:"partial"},
 {id:"11",slug:"payment-explorer",en:"Payment Explorer",zh:"支付浏览器",enDesc:"Explore payment requests, transactions and proofs.",zhDesc:"查看支付请求、链上交易与付款证明。",stage:"planned"}
] as const;

export function SiteHeader(){
 const t=useTranslations("nav");
 const locale=useLocale();
 const {theme,setTheme}=useTheme();
 const router=useRouter();
 const pathname=usePathname();
 const zh=locale==="zh-CN";
 const links=[
  {href:"/docs",label:t("docs")},
  {href:"/developers",label:t("developers")},
  {href:"/protocol",label:t("ecosystem")},
  {href:"/security",label:t("security")},
  {href:"/roadmap",label:t("roadmap")}
 ];
 const switchLocale=(next:"en"|"zh-CN")=>router.replace(pathname,{locale:next});
 const productMenu=<div role="group" aria-label={zh?"产品菜单":"Product menu"} className="grid w-[min(92vw,640px)] gap-2 p-3 sm:grid-cols-3">
  {productLinks.map(item=><Link key={item.id} href={`/products#${item.slug}`} className="group rounded-xl border border-transparent p-3 transition-all hover:-translate-y-0.5 hover:border-border hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
   <div className="flex items-center justify-between"><span className="text-[11px] font-semibold tracking-wide text-muted-foreground">{item.id}</span><span className={`rounded-full px-2 py-0.5 text-[9px] font-medium ${item.stage==="partial"?"bg-amber-500/10 text-amber-700 dark:text-amber-300":"bg-muted text-muted-foreground"}`}>{zh?(item.stage==="partial"?"部分实现":"规划中"):(item.stage==="partial"?"Partial":"Planned")}</span></div>
   <p className="mt-3 text-sm font-semibold">{zh?item.zh:item.en}</p><p className="mt-1 min-h-10 text-[11px] leading-5 text-muted-foreground">{zh?item.zhDesc:item.enDesc}</p>
   <span className="mt-3 inline-flex items-center gap-1 text-[10px] font-semibold text-primary">{zh?"了解产品":"Explore"}<ArrowUpRight size={12}/></span>
  </Link>)}
  <div className="col-span-full flex flex-wrap items-center justify-between gap-3 border-t border-border px-2 pt-3"><p className="text-[10px] text-muted-foreground">{zh?"协议、开发者工具与基础设施属于独立架构层。":"Protocol, developer tools and infrastructure have separate architecture boundaries."}</p><Link href="/products" className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline">{zh?"查看完整生态架构":"View ecosystem architecture"}<ArrowUpRight size={13}/></Link></div>
 </div>;
 return <header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-xl">
  <a href="#main-content" className="sr-only z-[60] rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:absolute focus:left-4 focus:top-3">{t("skipToMain")}</a>
  <div className="container flex h-[76px] items-center justify-between gap-2">
   <Link href="/" className="flex shrink-0 items-center gap-2"><span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-sm font-bold text-primary-foreground">C</span><span className="hidden text-[15px] font-semibold tracking-tight min-[360px]:inline sm:text-[17px]">CloudChainPay</span></Link>
   <nav aria-label={t("primaryNavigation")} className="hidden h-full items-center xl:flex">
    <NavigationMenu viewport={false}>
     <NavigationMenuList className="gap-1 text-xs">
      <NavigationMenuItem><NavigationMenuTrigger className="h-9 bg-transparent px-3 text-xs hover:bg-accent motion-reduce:transition-none motion-reduce:transform-none">{t("platform")}</NavigationMenuTrigger><NavigationMenuContent className="left-1/2 -translate-x-1/2 rounded-2xl border border-border bg-popover shadow-2xl">{productMenu}</NavigationMenuContent></NavigationMenuItem>
      {links.map(item=><NavigationMenuItem key={item.href}><NavigationMenuLink asChild active={pathname===item.href||pathname.startsWith(item.href+"/")}><Link href={item.href} className="px-3 py-2 text-xs text-muted-foreground hover:text-foreground">{item.label}</Link></NavigationMenuLink></NavigationMenuItem>)}
     </NavigationMenuList>
    </NavigationMenu>
   </nav>
   <div className="flex shrink-0 items-center gap-1.5">
    <DropdownMenu>
     <DropdownMenuTrigger asChild><Button type="button" variant="outline" size="sm" aria-label={t("switchLanguage")} className="gap-2 px-2.5 motion-reduce:transition-none"><Globe2 size={15}/><span className="hidden sm:inline">{zh?"English":"简体中文"}</span><span className="sm:hidden">{zh?"中文":"EN"}</span></Button></DropdownMenuTrigger>
     <DropdownMenuContent align="end">
      <DropdownMenuItem onSelect={()=>switchLocale("en")} aria-current={locale==="en"?"true":undefined}>English</DropdownMenuItem>
      <DropdownMenuItem onSelect={()=>switchLocale("zh-CN")} aria-current={zh?"true":undefined}>简体中文</DropdownMenuItem>
     </DropdownMenuContent>
    </DropdownMenu>
    <TooltipProvider>
     <Tooltip><TooltipTrigger asChild><Button type="button" variant="outline" size="icon" aria-label={t("toggleTheme")} aria-pressed={theme==="dark"} className="motion-reduce:transition-none" onClick={()=>setTheme(theme==="dark"?"light":"dark")}><span className="sr-only">{t("toggleTheme")}</span>{theme==="dark"?<Sun size={16}/>:<Moon size={16}/>}</Button></TooltipTrigger><TooltipContent>{zh?(theme==="dark"?"切换到白天模式":"切换到黑夜模式"):(theme==="dark"?"Switch to light mode":"Switch to dark mode")}</TooltipContent></Tooltip>
    </TooltipProvider>
    <Sheet>
     <SheetTrigger asChild><Button type="button" variant="outline" size="icon" className="xl:hidden" aria-label={t("openMenu")} aria-controls="mobile-navigation"><Menu size={17}/></Button></SheetTrigger>
     <SheetContent side="right" className="w-[min(88vw,380px)] overflow-y-auto border-l border-border p-0">
      <SheetHeader className="border-b border-border p-5 text-left"><SheetTitle>CloudChainPay</SheetTitle></SheetHeader>
      <nav id="mobile-navigation" aria-label={t("primaryNavigation")} className="flex flex-col gap-1 p-4">
       <SheetClose asChild><Link href="/products" className="rounded-lg px-3 py-2.5 text-sm font-semibold hover:bg-accent">{t("platform")}</Link></SheetClose>
       {productLinks.map(item=><SheetClose asChild key={item.id}><Link href={`/products#${item.slug}`} className="rounded-lg px-3 py-2 pl-6 text-xs text-muted-foreground hover:bg-accent hover:text-foreground">{zh?item.zh:item.en}</Link></SheetClose>)}
       <div className="my-2 border-t border-border"/>
       {links.map(item=><SheetClose asChild key={item.href}><Link href={item.href} className="rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:bg-accent hover:text-foreground">{item.label}</Link></SheetClose>)}
       <div className="my-2 border-t border-border"/>
       <p className="px-3 py-2 text-xs font-semibold text-muted-foreground">{zh?"语言":"LANGUAGE"}</p>
       <Button variant={locale==="en"?"secondary":"ghost"} className="justify-start" onClick={()=>switchLocale("en")}>English</Button>
       <Button variant={zh?"secondary":"ghost"} className="justify-start" onClick={()=>switchLocale("zh-CN")}>简体中文</Button>
      </nav>
     </SheetContent>
    </Sheet>
   </div>
  </div>
 </header>;
}
