import Link from "next/link";
import type { Locale } from "@/types";
export function Breadcrumbs({locale,items}:{locale:Locale;items:{label:string;href?:string}[]}) {
  const data={"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:items.map((x,i)=>({"@type":"ListItem",position:i+1,name:x.label,item:x.href?`${process.env.SITE_URL||"https://www.vtw-robotics.ai"}${x.href}`:undefined}))};
  return <><nav aria-label="Breadcrumb" className="shell py-5 text-sm text-slate-500"><ol className="flex flex-wrap gap-2"><li><Link href={`/${locale}`}>VTV</Link></li>{items.map((x,i)=><li key={x.label} className="flex gap-2"><span aria-hidden="true">/</span>{x.href&&i<items.length-1?<Link href={x.href}>{x.label}</Link>:<span aria-current="page">{x.label}</span>}</li>)}</ol></nav><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data)}}/></>;
}
