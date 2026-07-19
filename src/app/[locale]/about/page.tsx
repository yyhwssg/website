import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { getBusinessContent } from "@/content/business-content";
import { getDictionary } from "@/content/dictionaries";
import { requireLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { buildContactUrl } from "@/lib/urls";

export function generateMetadata({params}:{params:{locale:string}}){const l=requireLocale(params.locale),d=getDictionary(l);return pageMetadata(l,"/about",d.about.title,d.about.text)}
export default function AboutPage({params}:{params:{locale:string}}){const l=requireLocale(params.locale),d=getDictionary(l),b=getBusinessContent(l);return <>
  <PageHero eyebrow="VTW Robotics" title={d.about.title} text={d.about.text}/>
  <section className="section"><div className="shell grid gap-12 lg:grid-cols-12"><div className="lg:col-span-4"><p className="rule-label">{b.home.modelTitle}</p><h2 className="h2 mt-6">{b.home.modelTitle}</h2><p className="lead mt-6">{b.home.modelText}</p></div><div className="border-t-2 border-ink lg:col-span-8">{b.home.layers.map(([title,text,owner],i)=><div className="grid gap-5 border-b border-line py-7 md:grid-cols-[60px_1fr_1fr]" key={title}><span className="text-sm font-bold text-blue">0{i+1}</span><div><h3 className="text-xl font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></div><p className="border-l border-line pl-5 text-sm leading-6 text-slate-600">{owner}</p></div>)}</div></div></section>
  <section className="section bg-sky"><div className="shell grid gap-12 lg:grid-cols-12"><div className="lg:col-span-5"><p className="rule-label">{d.about.team}</p><h2 className="h2 mt-6">{d.about.team}</h2></div><div className="lg:col-span-7"><p className="lead">{d.about.teamText}</p><div className="mt-8 grid gap-px bg-line sm:grid-cols-3">{[[b.state.available,b.home.pillars[0][0]],[b.state.partner,b.home.pillars[2][0]],[b.state.building,b.home.pillars[3][0]]].map(([state,title])=><div className="bg-white p-6" key={state}><span className="text-xs font-bold uppercase tracking-[.1em] text-blue">{state}</span><p className="mt-8 font-bold">{title}</p></div>)}</div><Link className="btn btn-primary mt-8 sm:!w-auto" href={buildContactUrl(l,{topic:"project",source:"about"})}>{d.nav.contact}<ArrowRight size={18}/></Link></div></div></section>
  </>}
