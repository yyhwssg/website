import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { getBusinessContent } from "@/content/business-content";
import { getDictionary } from "@/content/dictionaries";
import { requireLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { buildLocalizedPath } from "@/lib/urls";

export function generateMetadata({params}:{params:{locale:string}}){const l=requireLocale(params.locale),d=getDictionary(l);return pageMetadata(l,"/support",d.support.title,d.support.text)}
export default function SupportPage({params}:{params:{locale:string}}){const l=requireLocale(params.locale),d=getDictionary(l),b=getBusinessContent(l),s=b.installation;return <>
  <PageHero eyebrow={d.support.form} title={d.support.title} text={d.support.text}/>
  <section className="border-b border-line"><div className="shell flex flex-col justify-between gap-6 py-8 md:flex-row md:items-center"><p className="max-w-3xl text-sm leading-6 text-slate-600">{s.note}</p><Link className="flex min-h-11 items-center gap-2 font-bold text-blue" href={buildLocalizedPath(l,"/installation-service")}>{s.kicker}<ArrowRight size={17}/></Link></div></section>
  <section className="section"><div className="shell"><p className="rule-label">{s.processTitle}</p><h2 className="h2 mt-6">{s.processTitle}</h2><ol className="mt-10 grid gap-px bg-line md:grid-cols-2 xl:grid-cols-6">{s.process.map((x,i)=><li className="min-h-48 bg-white p-6" key={x}><span className="text-sm font-bold text-blue">0{i+1}</span><p className="mt-16 font-bold leading-6">{x}</p></li>)}</ol></div></section>
  <section className="section bg-mist"><div className="shell grid gap-10 lg:grid-cols-[.65fr_1.35fr]"><div><p className="rule-label">{d.support.form}</p><h2 className="h2 mt-6">{d.support.form}</h2><p className="mt-5 text-sm leading-6 text-slate-600">{b.form.notice}</p></div><ContactForm d={d} locale={l} kind="support"/></div></section>
  </>}
