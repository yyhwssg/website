"use client";
import Link from "next/link";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/content/dictionaries";
import type { Locale } from "@/types";
import { categories } from "@/data/catalog";
import { getBusinessContent } from "@/content/business-content";

export function Header({locale,d}:{locale:Locale;d:Dictionary}) {
  const b=getBusinessContent(locale);
  const [mega,setMega]=useState(false); const [mobile,setMobile]=useState(false); const headerRef=useRef<HTMLElement>(null);
  useEffect(()=>{const close=(e:KeyboardEvent)=>{if(e.key==="Escape"){setMega(false);setMobile(false)}};document.addEventListener("keydown",close);return()=>document.removeEventListener("keydown",close)},[]);
  const items=[[b.nav.solutions,"industries"],[b.nav.software,"software-development"],[b.nav.installation,"installation-service"],[d.nav.manufacturers,"for-manufacturers"],[d.nav.support,"support"],[b.nav.company,"about"]];
  return <header ref={headerRef} className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
    <div className="shell flex h-[78px] items-center justify-between gap-5">
      <Link href={`/${locale}`} className="shrink-0 font-bold tracking-[-.03em] text-[21px]" aria-label="VTV Robotics home">VTV <span className="text-blue">Robotics</span></Link>
      <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
        <button data-testid="robots-menu" className="flex items-center gap-1 rounded-md px-3 py-2 font-semibold" onClick={()=>setMega(v=>!v)} aria-expanded={mega} aria-controls="mega-menu">{d.nav.robots}<ChevronDown size={16}/></button>
        {items.map(([label,path])=><Link className="rounded-md px-2 py-2 text-[13px] font-semibold hover:text-blue xl:px-3" key={path} href={`/${locale}/${path}`}>{label}</Link>)}
      </nav>
      <div className="hidden items-center gap-3 lg:flex"><LanguageSwitch locale={locale}/><Link className="btn btn-primary text-sm" href={`/${locale}/contact`}>{d.nav.consult}<ArrowUpRight size={16}/></Link></div>
      <button data-testid="mobile-menu-button" className="rounded-md p-2 lg:hidden" onClick={()=>setMobile(v=>!v)} aria-label={mobile?d.nav.close:d.nav.menu} aria-expanded={mobile}>{mobile?<X/>:<Menu/>}</button>
    </div>
    {mega&&<div id="mega-menu" data-testid="mega-menu" className="absolute inset-x-0 top-full border-y border-line bg-white shadow-card"><div className="shell grid grid-cols-3 gap-4 py-7 xl:grid-cols-5">{categories.map(c=><Link onClick={()=>setMega(false)} key={c.slug} className="group border-l border-line pl-4" href={`/${locale}/robots/${c.slug}`}><span className="text-sm font-bold group-hover:text-blue">{c.name[locale]}</span><span className="mt-1 block text-xs text-slate-500">{c.text[locale]}</span></Link>)}<div className="border-l border-blue pl-4"><Link className="flex items-center gap-2 font-bold text-blue" href={`/${locale}/robots`}>{d.common.all}<ArrowUpRight size={17}/></Link><Link className="mt-4 block text-sm font-semibold" href={`/${locale}/software-development`}>{b.nav.software}</Link><Link className="mt-3 block text-sm font-semibold" href={`/${locale}/installation-service`}>{b.nav.installation}</Link></div></div></div>}
    {mobile&&<nav data-testid="mobile-menu" className="border-t border-line bg-white px-5 pb-6 pt-4 lg:hidden" aria-label="Mobile navigation"><Link className="block border-b border-line py-3 font-semibold" href={`/${locale}/robots`}>{d.nav.robots}</Link>{items.map(([label,path])=><Link onClick={()=>setMobile(false)} className="block border-b border-line py-3 font-semibold" key={path} href={`/${locale}/${path}`}>{label}</Link>)}<div className="mt-5 flex items-center justify-between"><LanguageSwitch locale={locale}/><Link className="btn btn-primary !w-auto text-sm" href={`/${locale}/contact`}>{d.nav.consult}</Link></div></nav>}
  </header>;
}

function LanguageSwitch({locale}:{locale:Locale}) { return <div className="flex items-center gap-1" aria-label="Language"><span className="sr-only">Language</span>{(["de","en","zh"] as Locale[]).map(x=><Link data-testid={`lang-${x}`} key={x} href={`/${x}`} className={`rounded px-2 py-1 text-xs font-bold uppercase ${x===locale?"bg-ink text-white":"text-slate-500 hover:bg-mist"}`}>{x}</Link>)}</div> }
