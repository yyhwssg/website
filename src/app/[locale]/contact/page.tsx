import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { getBusinessContent } from "@/content/business-content";
import { getCatalogCopy } from "@/content/catalog-copy";
import { getDictionary } from "@/content/dictionaries";
import { requireLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export function generateMetadata({params}:{params:{locale:string}}){const l=requireLocale(params.locale),d=getDictionary(l);return pageMetadata(l,"/contact",d.contact.title,d.contact.text)}
export default function ContactPage({params,searchParams}:{params:{locale:string};searchParams:{topic?:string;brand?:string;product?:string;scene?:string;source?:string}}){const l=requireLocale(params.locale),d=getDictionary(l),b=getBusinessContent(l),c=getCatalogCopy(l),topic=b.form.topics.some(([value])=>value===searchParams.topic)?searchParams.topic:"";return <><PageHero eyebrow={c.contactEyebrow} title={b.home.ctaTitle} text={b.home.ctaText}/><section className="section"><div className="shell grid gap-12 lg:grid-cols-[.62fr_1.38fr]"><aside><p className="rule-label">VTW Robotics</p><h2 className="mt-6 text-3xl font-bold">{b.form.topic}</h2><ul className="mt-8 border-t-2 border-ink">{b.form.topics.map(([value,label])=><li className="border-b border-line py-3 text-sm font-bold" key={value}>{label}</li>)}</ul><dl className="mt-10 space-y-5"><div><dt className="eyebrow">{c.address}</dt><dd className="mt-1">{d.common.infoPending}</dd></div><div><dt className="eyebrow">{c.phone}</dt><dd className="mt-1">{d.common.infoPending}</dd></div><div><dt className="eyebrow">E-Mail</dt><dd className="mt-1">{d.common.infoPending}</dd></div></dl></aside><ContactForm d={d} locale={l} defaultTopic={topic} context={{brand:searchParams.brand,product:searchParams.product,scene:searchParams.scene,source:searchParams.source}}/></div></section></>}
