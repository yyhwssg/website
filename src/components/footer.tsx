"use client";
import Link from "next/link";
import { Linkedin, Youtube } from "lucide-react";
import { useState } from "react";
import type { Dictionary } from "@/content/dictionaries";
import { getBusinessContent } from "@/content/business-content";
import { getCatalogCopy } from "@/content/catalog-copy";
import type { Locale } from "@/types";

export function Footer({locale,d}:{locale:Locale;d:Dictionary}) {
  const b=getBusinessContent(locale),c=getCatalogCopy(locale),[cookie,setCookie]=useState(false);
  const services=[[b.nav.software,"software-development"],[b.nav.installation,"installation-service"],[d.nav.manufacturers,"for-manufacturers"],[d.nav.support,"support"],[d.nav.contact,"contact"]] as const;
  return <footer className="bg-ink text-white">
    <div className="shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-5">
      <div className="lg:col-span-2"><div className="text-2xl font-bold">VTV <span className="text-[#6ba3ff]">Robotics</span></div><p className="mt-4 max-w-sm text-slate-300">{b.home.pillars[0][0]} · {b.software.kicker} · {b.installation.kicker}</p><p className="mt-3 text-xs text-slate-500">www.vtw-robotics.ai · {b.state.confirm}</p><div className="mt-7 flex gap-3"><span aria-label={d.footer.social} className="rounded border border-white/20 p-2"><Linkedin/></span><span className="rounded border border-white/20 p-2"><Youtube/></span></div></div>
      <div><h2 className="mb-4 font-bold">{d.footer.products}</h2>{[[c.brands,"brands"],[c.robots,"robots"],[c.applications,"applications"],[c.compare,"compare"]].map(([label,path])=><Link key={path} className="mb-2 block text-sm text-slate-300 hover:text-white" href={`/${locale}/${path}`}>{label}</Link>)}</div>
      <div><h2 className="mb-4 font-bold">Services</h2>{services.map(([label,path])=><Link key={path} className="mb-2 block text-sm text-slate-300 hover:text-white" href={`/${locale}/${path}`}>{label}</Link>)}</div>
      <div><h2 className="mb-4 font-bold">{d.footer.legal}</h2><Link className="mb-2 block text-sm text-slate-300" href={`/${locale}/about`}>{b.nav.company}</Link><Link className="mb-2 block text-sm text-slate-300" href={`/${locale}/impressum`}>Impressum</Link><Link className="mb-2 block text-sm text-slate-300" href={`/${locale}/datenschutz`}>Datenschutz</Link><button onClick={()=>setCookie(true)} className="text-left text-sm text-slate-300">Cookie-Einstellungen</button><p className="mt-5 text-sm text-slate-400">{d.common.infoPending}</p></div>
    </div>
    <div className="border-t border-white/10"><div className="shell flex flex-col justify-between gap-2 py-5 text-xs text-slate-400 sm:flex-row"><span>© {new Date().getFullYear()} VTV Robotics</span><span>{d.common.demo} · {b.state.confirm}</span></div></div>
    {cookie&&<div role="dialog" aria-modal="true" aria-label="Cookie settings" className="fixed inset-0 z-[80] grid place-items-center bg-ink/60 p-5"><div className="max-w-lg rounded bg-white p-7 text-ink"><h2 className="text-2xl font-bold">Cookie-Einstellungen</h2><p className="mt-3 text-sm text-slate-600">Technisch notwendige Einstellungen sind vorgesehen. Vor Veröffentlichung sind Consent-Management und rechtliche Anforderungen zu prüfen.</p><button autoFocus onClick={()=>setCookie(false)} className="btn btn-primary mt-5">{d.common.close}</button></div></div>}
  </footer>;
}
