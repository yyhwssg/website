import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { getBusinessContent } from "@/content/business-content";
import { getDictionary } from "@/content/dictionaries";
import { requireLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export function generateMetadata({params}:{params:{locale:string}}){const l=requireLocale(params.locale),m=getBusinessContent(l).manufacturers;return pageMetadata(l,"/for-manufacturers",m.title,m.text)}
export default function ManufacturerPage({params}:{params:{locale:string}}){const l=requireLocale(params.locale),d=getDictionary(l),m=getBusinessContent(l).manufacturers;return <>
  <PageHero eyebrow={m.kicker} title={m.title} text={m.text}/>
  <section className="section"><div className="shell"><p className="rule-label">{m.servicesTitle}</p><h2 className="h2 mt-6">{m.servicesTitle}</h2><div className="mt-10 grid gap-px bg-line md:grid-cols-2 lg:grid-cols-3">{m.services.map((x,i)=><div className="min-h-40 bg-white p-6" key={x}><span className="text-xs font-bold text-blue">{String(i+1).padStart(2,"0")}</span><p className="mt-14 font-bold">{x}</p></div>)}</div></div></section>
  <section className="section bg-ink text-white"><div className="shell"><p className="rule-label !text-[#7CADFF] before:!bg-[#7CADFF]">{m.processTitle}</p><h2 className="h2 mt-6">{m.processTitle}</h2><ol className="mt-12 grid gap-px bg-white/20 md:grid-cols-2 lg:grid-cols-5">{m.process.map((x,i)=><li className="min-h-48 bg-ink p-6" key={x}><span className="text-sm font-bold text-[#7CADFF]">{String(i+1).padStart(2,"0")}</span><p className="mt-16 font-bold leading-6">{x}</p></li>)}</ol></div></section>
  <section className="section bg-sky"><div className="shell grid gap-12 lg:grid-cols-12"><div className="lg:col-span-5"><p className="rule-label">{m.requirementsTitle}</p><h2 className="h2 mt-6">{m.requirementsTitle}</h2><ul className="mt-8 border-t-2 border-ink">{m.requirements.map((x,i)=><li className="flex gap-4 border-b border-line py-4" key={x}><span className="text-sm font-bold text-blue">0{i+1}</span><span className="font-bold">{x}</span></li>)}</ul></div><div className="lg:col-span-7"><ContactForm d={d} locale={l} defaultTopic="manufacturer"/></div></div></section>
  </>}
