import Link from "next/link";
import type { Locale } from "@/types";
import { getCatalogCopy } from "@/content/catalog-copy";
import { buildLocalizedPath } from "@/lib/urls";
export function Breadcrumbs({locale,items}:{locale:Locale;items:{label:string;href?:string}[]}) {
  const c=getCatalogCopy(locale),base=process.env.SITE_URL||"https://www.vtw-robotics.ai",home=buildLocalizedPath(locale),data={"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:c.home,item:`${base}${home}`},...items.map((x,i)=>({"@type":"ListItem",position:i+2,name:x.label,item:x.href?`${base}${x.href}`:undefined}))]};
  return <><nav aria-label={c.mainNavigation} className="shell py-5 text-sm text-slate-500"><ol className="flex flex-wrap gap-2"><li><Link href={home}>VTW</Link></li>{items.map((x,i)=><li key={x.label} className="flex gap-2"><span aria-hidden="true">/</span>{x.href&&i<items.length-1?<Link href={x.href}>{x.label}</Link>:<span aria-current="page">{x.label}</span>}</li>)}</ol></nav><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data)}}/></>;
}
