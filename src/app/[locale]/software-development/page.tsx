import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { getBusinessContent } from "@/content/business-content";
import { requireLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { buildContactUrl } from "@/lib/urls";

export function generateMetadata({params}:{params:{locale:string}}){const l=requireLocale(params.locale),s=getBusinessContent(l).software;return pageMetadata(l,"/software-development",s.title,s.text)}
export default function SoftwarePage({params}:{params:{locale:string}}){const l=requireLocale(params.locale),s=getBusinessContent(l).software;return <>
  <PageHero eyebrow={s.kicker} title={s.title} text={s.text}/>
  <section className="border-b border-line bg-amber-50"><div className="shell grid gap-5 py-8 md:grid-cols-[260px_1fr]"><h2 className="text-xl font-bold text-amber-950">{s.boundaryTitle}</h2><p className="leading-7 text-amber-950">{s.boundary}</p></div></section>
  <section className="section"><div className="shell"><div className="grid gap-px bg-line md:grid-cols-2">{s.groups.map(([title,items],i)=><section className="bg-white p-7 md:p-9" key={title}><span className="text-sm font-bold text-blue">0{i+1}</span><h2 className="mt-10 text-3xl font-bold">{title}</h2><ul className="mt-6 space-y-3">{items.map(x=><li className="flex gap-3 text-slate-700" key={x}><Check size={17} className="mt-0.5 shrink-0 text-blue"/>{x}</li>)}</ul></section>)}</div></div></section>
  <section className="section bg-ink text-white"><div className="shell"><p className="rule-label !text-[#7CADFF] before:!bg-[#7CADFF]">{s.kicker}</p><h2 className="h2 mt-6">{s.kicker}</h2><ol className="mt-12 grid gap-px bg-white/20 sm:grid-cols-2 lg:grid-cols-4">{s.process.map((x,i)=><li className="min-h-52 bg-ink p-6" key={x}><span className="text-sm font-bold text-[#7CADFF]">0{i+1}</span><p className="mt-20 font-bold">{x}</p></li>)}</ol></div></section>
  <section className="section"><div className="shell border-t-4 border-blue bg-mist p-8 md:p-12"><div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end"><div><p className="rule-label">{s.boundaryTitle}</p><h2 className="h2 mt-5">{s.cta}</h2></div><Link className="btn btn-primary sm:!w-auto" href={buildContactUrl(l,{topic:"software",source:"software"})}>{s.cta}<ArrowRight size={18}/></Link></div></div></section>
  </>}
