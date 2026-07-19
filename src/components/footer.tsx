"use client";
import Link from "next/link";
import { useEffect,useRef,useState } from "react";
import type { Dictionary } from "@/content/dictionaries";
import { getBusinessContent } from "@/content/business-content";
import { getCatalogCopy } from "@/content/catalog-copy";
import { buildLocalizedPath } from "@/lib/urls";
import type { Locale } from "@/types";

export function Footer({locale,d}:{locale:Locale;d:Dictionary}){
  const b=getBusinessContent(locale),c=getCatalogCopy(locale),[cookie,setCookie]=useState(false),triggerRef=useRef<HTMLButtonElement>(null),dialogRef=useRef<HTMLDivElement>(null);
  const close=()=>{setCookie(false);setTimeout(()=>triggerRef.current?.focus(),0)};
  useEffect(()=>{if(!cookie)return;const previous=document.body.style.overflow;document.body.style.overflow="hidden";const controls=()=>Array.from(dialogRef.current?.querySelectorAll<HTMLElement>('button,a[href]')||[]);controls()[0]?.focus();const key=(e:KeyboardEvent)=>{if(e.key==="Escape"){e.preventDefault();close();return}if(e.key!=="Tab")return;const nodes=controls();if(!nodes.length)return;const first=nodes[0],last=nodes[nodes.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}};document.addEventListener("keydown",key);return()=>{document.body.style.overflow=previous;document.removeEventListener("keydown",key)}},[cookie]);
  const services=[[c.software,"/software-development"],[c.installation,"/installation-service"],[c.manufacturers,"/for-manufacturers"],[c.support,"/support"],[c.contact,"/contact"]] as const;
  return <footer className="bg-ink text-white"><div className="shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-5">
    <div className="lg:col-span-2"><div className="text-2xl font-bold">VTW <span className="text-[#6ba3ff]">Robotics</span></div><p className="mt-4 max-w-sm text-slate-300">{b.home.pillars[0][0]} · {b.software.kicker} · {b.installation.kicker}</p><p className="mt-3 text-xs text-slate-500">www.vtw-robotics.ai · {c.footerNote}</p></div>
    <div><h2 className="mb-4 font-bold">{d.footer.products}</h2>{[[c.brands,"/brands"],[c.robots,"/robots"],[c.applications,"/applications"],[c.compare,"/compare"]].map(([label,path])=><Link key={path} className="mb-1 block min-h-11 py-2 text-sm text-slate-300 hover:text-white" href={buildLocalizedPath(locale,path)}>{label}</Link>)}</div>
    <div><h2 className="mb-4 font-bold">{c.services}</h2>{services.map(([label,path])=><Link key={path} className="mb-1 block min-h-11 py-2 text-sm text-slate-300 hover:text-white" href={buildLocalizedPath(locale,path)}>{label}</Link>)}</div>
    <div><h2 className="mb-4 font-bold">{d.footer.legal}</h2><Link className="mb-1 block min-h-11 py-2 text-sm text-slate-300" href={buildLocalizedPath(locale,"/about")}>{c.about}</Link><Link className="mb-1 block min-h-11 py-2 text-sm text-slate-300" href={buildLocalizedPath(locale,"/impressum")}>{c.legalNotice}</Link><Link className="mb-1 block min-h-11 py-2 text-sm text-slate-300" href={buildLocalizedPath(locale,"/datenschutz")}>{c.privacy}</Link><button ref={triggerRef} onClick={()=>setCookie(true)} className="min-h-11 text-left text-sm text-slate-300 underline-offset-4 hover:underline">{c.cookieSettings}</button><p className="mt-5 text-sm text-slate-400">{c.cookiePlaceholder}</p></div>
  </div><div className="border-t border-white/10"><div className="shell flex flex-col justify-between gap-2 py-5 text-xs text-slate-400 sm:flex-row"><span>© {new Date().getFullYear()} VTW Robotics</span><span>{d.common.demo} · {c.footerNote}</span></div></div>
  {cookie&&<div role="presentation" className="fixed inset-0 z-[90] grid place-items-center bg-ink/60 p-5" onPointerDown={e=>{if(e.target===e.currentTarget)close()}}><div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="cookie-title" aria-describedby="cookie-description" className="max-w-lg bg-white p-7 text-ink shadow-card"><h2 id="cookie-title" className="text-2xl font-bold">{c.cookieTitle}</h2><p id="cookie-description" className="mt-3 text-sm leading-6 text-slate-600">{c.cookieBody}</p><button autoFocus onClick={close} className="btn btn-primary mt-5">{c.cookieClose}</button></div></div>}
  </footer>
}
