import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { getBusinessContent } from "@/content/business-content";
import { requireLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { buildContactUrl } from "@/lib/urls";

export function generateMetadata({params}:{params:{locale:string}}){const l=requireLocale(params.locale),s=getBusinessContent(l).installation;return pageMetadata(l,"/installation-service",s.title,s.text)}
export default function InstallationPage({params}:{params:{locale:string}}){const l=requireLocale(params.locale),s=getBusinessContent(l).installation;return <>
  <PageHero eyebrow={s.kicker} title={s.title} text={s.text}/>
  <section className="section"><div className="shell"><p className="rule-label">{s.scopeTitle}</p><h2 className="h2 mt-6">{s.scopeTitle}</h2><div className="mt-10 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">{s.scope.map((x,i)=><div className="min-h-40 bg-white p-6" key={x}><span className="text-xs font-bold text-blue">{String(i+1).padStart(2,"0")}</span><p className="mt-14 font-bold">{x}</p></div>)}</div></div></section>
  <section className="section bg-sky"><div className="shell grid gap-12 lg:grid-cols-12"><div className="lg:col-span-4"><p className="rule-label">{s.actorsTitle}</p><h2 className="h2 mt-6">{s.actorsTitle}</h2><p className="mt-6 border-l-2 border-amber-500 bg-amber-50 p-5 text-sm leading-6 text-amber-950">{s.note}</p></div><div className="border-t-2 border-ink lg:col-span-8">{s.actors.map(([title,text],i)=><div className="grid gap-4 border-b border-line py-6 md:grid-cols-[60px_190px_1fr]" key={title}><span className="text-sm font-bold text-blue">0{i+1}</span><h3 className="font-bold">{title}</h3><p className="text-sm leading-6 text-slate-600">{text}</p></div>)}</div></div></section>
  <section className="section bg-ink text-white"><div className="shell"><p className="rule-label !text-[#7CADFF] before:!bg-[#7CADFF]">{s.processTitle}</p><h2 className="h2 mt-6">{s.processTitle}</h2><ol className="mt-12 grid gap-px bg-white/20 md:grid-cols-2 xl:grid-cols-6">{s.process.map((x,i)=><li className="min-h-52 bg-ink p-6" key={x}><span className="text-sm font-bold text-[#7CADFF]">0{i+1}</span><p className="mt-20 font-bold leading-6">{x}</p></li>)}</ol></div></section>
  <section className="section"><div className="shell flex flex-col items-start justify-between gap-8 border-t-4 border-blue bg-mist p-8 md:flex-row md:items-end md:p-12"><h2 className="h2 max-w-3xl">{s.cta}</h2><Link className="btn btn-primary sm:!w-auto" href={buildContactUrl(l,{topic:"deployment",source:"installation"})}>{s.cta}<ArrowRight size={18}/></Link></div></section>
  </>}
