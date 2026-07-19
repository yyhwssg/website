"use client";
import Link from "next/link";
import { usePathname,useSearchParams } from "next/navigation";
import { ArrowUpRight,ChevronDown,Menu,Search,X } from "lucide-react";
import { useCallback,useEffect,useRef,useState } from "react";
import { createPortal } from "react-dom";
import { brands } from "@/data/brands";
import { applicationScenes } from "@/data/application-scenes";
import { getCatalogCopy } from "@/content/catalog-copy";
import { buildLocalizedPath,replaceLocale } from "@/lib/urls";
import type { Locale } from "@/types";

type Mega="brands"|"applications";

export function Header({locale}:{locale:Locale}){
  const c=getCatalogCopy(locale),pathname=usePathname(),params=useSearchParams();
  const [mega,setMega]=useState<Mega|null>(null),[mobile,setMobile]=useState(false),[mobileGroup,setMobileGroup]=useState<Mega|null>(null);
  const headerRef=useRef<HTMLElement>(null),mobileRef=useRef<HTMLElement>(null),menuButtonRef=useRef<HTMLButtonElement>(null),openTimer=useRef<ReturnType<typeof setTimeout>|null>(null),closeTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
  const clearTimers=useCallback(()=>{if(openTimer.current)clearTimeout(openTimer.current);if(closeTimer.current)clearTimeout(closeTimer.current);openTimer.current=null;closeTimer.current=null},[]);
  const open=useCallback((type:Mega,delay=100)=>{clearTimers();openTimer.current=setTimeout(()=>setMega(type),mega&&mega!==type?0:delay)},[clearTimers,mega]);
  const close=useCallback((delay=220)=>{clearTimers();closeTimer.current=setTimeout(()=>setMega(null),delay)},[clearTimers]);
  const closeMobile=useCallback((restore=true)=>{setMobile(false);setMobileGroup(null);if(restore)setTimeout(()=>menuButtonRef.current?.focus(),0)},[]);
  useEffect(()=>{setMega(null);closeMobile(false)},[pathname,params,closeMobile]);
  useEffect(()=>{const outside=(e:PointerEvent)=>{if(!headerRef.current?.contains(e.target as Node))setMega(null)};document.addEventListener("pointerdown",outside);return()=>document.removeEventListener("pointerdown",outside)},[]);
  useEffect(()=>()=>clearTimers(),[clearTimers]);
  useEffect(()=>{if(!mobile)return;const previous=document.body.style.overflow;document.body.style.overflow="hidden";const panel=mobileRef.current;const focusable=()=>Array.from(panel?.querySelectorAll<HTMLElement>('a[href],button:not([disabled])')||[]);focusable()[0]?.focus();const key=(e:KeyboardEvent)=>{if(e.key==="Escape"){e.preventDefault();closeMobile();return}if(e.key!=="Tab")return;const nodes=focusable();if(!nodes.length)return;const first=nodes[0],last=nodes[nodes.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}};document.addEventListener("keydown",key);return()=>{document.body.style.overflow=previous;document.removeEventListener("keydown",key)}},[mobile,closeMobile]);
  useEffect(()=>{const key=(e:KeyboardEvent)=>{if(e.key==="Escape")setMega(null)};document.addEventListener("keydown",key);return()=>document.removeEventListener("keydown",key)},[]);
  const active=(path:string)=>pathname===buildLocalizedPath(locale,path)||pathname.startsWith(`${buildLocalizedPath(locale,path)}/`);
  const openAndFocus=(type:Mega)=>{clearTimers();setMega(type);setTimeout(()=>headerRef.current?.querySelector<HTMLElement>(`#${type}-mega-menu a[href]`)?.focus(),0)};
  const linkClass=(path:string)=>`min-h-11 px-2 py-3 text-[13px] font-semibold transition-colors xl:px-3 ${active(path)?"text-blue underline decoration-2 underline-offset-8":"hover:text-blue"}`;
  const items=[[c.software,"/software-development"],[c.installation,"/installation-service"],[c.manufacturers,"/for-manufacturers"],[c.support,"/support"],[c.about,"/about"]] as const;
  return <header ref={headerRef} onBlurCapture={e=>{if(!headerRef.current?.contains(e.relatedTarget as Node))close()}} className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
    <div className="shell flex h-[78px] items-center justify-between gap-4"><Link href={buildLocalizedPath(locale)} className="shrink-0 text-[21px] font-bold tracking-[-.03em]" aria-label="VTW Robotics"><span>VTW </span><span className="text-blue">Robotics</span></Link>
      <nav className="hidden items-center xl:flex" aria-label={c.mainNavigation}>
        <MegaButton id="brands-menu" controls="brands-mega-menu" label={c.brands} open={mega==="brands"} active={active("/brands")} onPointerEnter={()=>open("brands")} onPointerLeave={()=>close()} onFocus={()=>open("brands",0)} onClick={()=>{clearTimers();setMega(mega==="brands"?null:"brands")}} onKeyDown={e=>{if(e.key==="ArrowDown"){e.preventDefault();openAndFocus("brands")}}}/>
        <Link className={linkClass("/robots")} href={buildLocalizedPath(locale,"/robots")}>{c.robots}</Link>
        <MegaButton id="applications-menu" controls="applications-mega-menu" label={c.applications} open={mega==="applications"} active={active("/applications")} onPointerEnter={()=>open("applications")} onPointerLeave={()=>close()} onFocus={()=>open("applications",0)} onClick={()=>{clearTimers();setMega(mega==="applications"?null:"applications")}} onKeyDown={e=>{if(e.key==="ArrowDown"){e.preventDefault();openAndFocus("applications")}}}/>
        {items.map(([label,path])=><Link className={linkClass(path)} href={buildLocalizedPath(locale,path)} key={path}>{label}</Link>)}
      </nav>
      <div className="hidden items-center gap-2 xl:flex"><Link aria-label={c.search} className={`grid min-h-11 min-w-11 place-items-center ${active("/search")?"text-blue":"hover:text-blue"}`} href={buildLocalizedPath(locale,"/search")}><Search size={19}/></Link><LanguageSwitch locale={locale}/><Link className="btn btn-primary text-sm" href={buildLocalizedPath(locale,"/contact")}>{c.contact}<ArrowUpRight size={16}/></Link></div>
      <button ref={menuButtonRef} data-testid="mobile-menu-button" className="grid min-h-11 min-w-11 place-items-center xl:hidden" onClick={()=>mobile?closeMobile():setMobile(true)} aria-controls="mobile-navigation" aria-expanded={mobile} aria-label={mobile?c.closeMenu:c.openMenu}>{mobile?<X/>:<Menu/>}</button>
    </div>
    {mega&&<MegaMenu locale={locale} type={mega} closeMenu={()=>setMega(null)} onPointerEnter={()=>clearTimers()} onPointerLeave={()=>close()}/>}
    {mobile&&createPortal(<div data-testid="mobile-overlay" className="fixed inset-0 top-[78px] z-[70] bg-ink/55 xl:hidden" onPointerDown={e=>{if(e.target===e.currentTarget)closeMobile()}}><nav ref={mobileRef} id="mobile-navigation" data-testid="mobile-menu" className="absolute inset-y-0 right-0 w-[min(94vw,520px)] overflow-y-auto overscroll-contain bg-white px-5 pb-[max(32px,env(safe-area-inset-bottom))] shadow-card" aria-label={c.mainNavigation}>
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-white py-3"><strong>{c.mainNavigation}</strong><button className="grid min-h-11 min-w-11 place-items-center" onClick={()=>closeMobile()} aria-label={c.closeMenu}><X/></button></div>
      <MobileGroup test="mobile-brands" title={c.brands} open={mobileGroup==="brands"} onToggle={()=>setMobileGroup(mobileGroup==="brands"?null:"brands")}>{brands.map(x=><Link className="min-h-11 py-3 text-sm font-semibold" href={buildLocalizedPath(locale,`/brands/${x.slug}`)} key={x.id}>{x.name} · {x.chineseName}</Link>)}</MobileGroup>
      <Link className="block min-h-11 border-b border-line py-4 font-bold" href={buildLocalizedPath(locale,"/robots")}>{c.robots}</Link>
      <MobileGroup test="mobile-applications" title={c.applications} open={mobileGroup==="applications"} onToggle={()=>setMobileGroup(mobileGroup==="applications"?null:"applications")}>{applicationScenes.map(x=><Link className="min-h-11 py-3 text-sm font-semibold" href={buildLocalizedPath(locale,`/applications/${x.slug}`)} key={x.id}>{x.name[locale]}</Link>)}</MobileGroup>
      {items.map(([label,path])=><Link className="block min-h-11 border-b border-line py-4 font-bold" href={buildLocalizedPath(locale,path)} key={path}>{label}</Link>)}
      <Link className="block min-h-11 border-b border-line py-4 font-bold" href={buildLocalizedPath(locale,"/contact")}>{c.contact}</Link>
      <div className="mt-5 flex items-center justify-between gap-4"><LanguageSwitch locale={locale}/><Link className="btn btn-primary !w-auto text-sm" href={buildLocalizedPath(locale,"/search")}><Search size={17}/>{c.search}</Link></div>
    </nav></div>,document.body)}
  </header>
}

function MegaButton({id,controls,label,open,active,onPointerEnter,onPointerLeave,onFocus,onClick,onKeyDown}:{id:string;controls:string;label:string;open:boolean;active:boolean;onPointerEnter:()=>void;onPointerLeave:()=>void;onFocus:()=>void;onClick:()=>void;onKeyDown:(e:React.KeyboardEvent<HTMLButtonElement>)=>void}){return <button id={id} data-testid={id} aria-haspopup="true" aria-controls={controls} aria-expanded={open} className={`flex min-h-11 items-center gap-1 px-3 py-3 text-[13px] font-semibold ${active?"text-blue underline decoration-2 underline-offset-8":"hover:text-blue"}`} onPointerEnter={onPointerEnter} onPointerLeave={onPointerLeave} onFocus={onFocus} onClick={onClick} onKeyDown={onKeyDown}>{label}<ChevronDown size={15}/></button>}

function MegaMenu({locale,type,closeMenu,onPointerEnter,onPointerLeave}:{locale:Locale;type:Mega;closeMenu:()=>void;onPointerEnter:()=>void;onPointerLeave:()=>void}){const c=getCatalogCopy(locale),isBrands=type==="brands";return <div id={`${type}-mega-menu`} data-testid={`${type}-mega-menu`} role="region" aria-labelledby={`${type}-menu`} onPointerEnter={onPointerEnter} onPointerLeave={onPointerLeave} className="absolute inset-x-0 top-full z-[60] border-y border-line bg-white shadow-card"><div className="shell grid grid-cols-4 gap-px bg-line py-7 xl:grid-cols-5">{isBrands?brands.map(x=><Link onClick={closeMenu} className="min-h-20 bg-white p-4 hover:bg-mist focus:bg-mist" href={buildLocalizedPath(locale,`/brands/${x.slug}`)} key={x.id}><strong className="block">{x.name}</strong><span className="text-xs font-bold text-slate-500">{x.chineseName} · {c.demoBrand}</span></Link>):applicationScenes.map(x=><Link onClick={closeMenu} className="min-h-20 bg-white p-4 hover:bg-mist focus:bg-mist" href={buildLocalizedPath(locale,`/applications/${x.slug}`)} key={x.id}><strong className="block">{x.name[locale]}</strong><span className="text-xs text-slate-500">{x.tasks.slice(0,2).map(t=>t[locale]).join(" · ")}</span></Link>)}<Link onClick={closeMenu} className="flex min-h-20 items-center gap-2 bg-ink p-4 font-bold text-white" href={buildLocalizedPath(locale,isBrands?"/brands":"/applications")}>{isBrands?c.brands:c.applications}<ArrowUpRight size={17}/></Link></div></div>}

function MobileGroup({title,children,test,open,onToggle}:{title:string;children:React.ReactNode;test:string;open:boolean;onToggle:()=>void}){return <div className="border-b border-line"><button data-testid={test} onClick={onToggle} className="flex min-h-12 w-full items-center justify-between py-4 font-bold" aria-expanded={open}>{title}<ChevronDown className={open?"rotate-180":""} size={17}/></button>{open&&<div className="grid grid-cols-2 gap-x-5 pb-4">{children}</div>}</div>}

function LanguageSwitch({locale}:{locale:Locale}){const c=getCatalogCopy(locale),pathname=usePathname(),params=useSearchParams(),[hash,setHash]=useState("");useEffect(()=>setHash(window.location.hash),[pathname,params]);const query=new URLSearchParams(params.toString()).toString();return <div className="flex items-center gap-1" aria-label={c.language}>{(["de","en","zh"] as Locale[]).map(x=>{const path=replaceLocale(pathname,x),href=`${path}${query?`?${query}`:""}${hash}`;return <Link data-testid={`lang-${x}`} key={x} href={href} hrefLang={x} className={`grid min-h-11 min-w-9 place-items-center px-2 py-1 text-xs font-bold uppercase ${x===locale?"bg-ink text-white":"text-slate-500 hover:bg-mist"}`}>{x}</Link>})}</div>}
