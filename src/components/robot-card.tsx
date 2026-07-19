import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Robot, Locale } from "@/types";
import type { Dictionary } from "@/content/dictionaries";
import { categories } from "@/data/catalog";
import { RobotVisual } from "./robot-visual";
import { getCatalogCopy } from "@/content/catalog-copy";
import { buildContactUrl,buildLocalizedPath } from "@/lib/urls";

export function RobotCard({robot,locale,d}:{robot:Robot;locale:Locale;d:Dictionary}) {
  const cat=categories.find(x=>x.slug===robot.category);
  const c=getCatalogCopy(locale);
  return <article className="product-card flex h-full flex-col"><div className="relative"><RobotVisual compact locale={locale} variant={Number(robot.id.replace(/\D/g,""))||0} label={`${robot.name[locale]} · ${c.genericDemoIllustration}`}/><span className="absolute bottom-0 left-0 bg-amber-300 px-4 py-2 text-[11px] font-black uppercase tracking-[.1em] text-ink">{c.developmentProfile}</span></div><div className="flex flex-1 flex-col border-x border-b border-line p-6"><div className="flex items-center justify-between gap-2"><span className="eyebrow">{cat?.name[locale]}</span><span className="text-xs font-bold text-slate-500">{d.common.demo}</span></div><h3 className="mt-4 text-[28px] font-bold tracking-[-.035em]">{robot.name[locale]}</h3><p className="mt-3 min-h-12 text-sm leading-6 text-slate-600">{robot.shortDescription[locale]}</p><dl className="mt-5 grid gap-0 border-t border-line text-xs"><div className="grid grid-cols-[110px_1fr] border-b border-line py-3"><dt className="font-bold">{c.interfaceLabel}</dt><dd className="text-slate-600">{robot.interfaceCapabilities[0][locale]}</dd></div><div className="grid grid-cols-[110px_1fr] border-b border-line py-3"><dt className="font-bold">{c.salesStatus}</dt><dd className="text-slate-600">{robot.salesRegions[locale]}</dd></div></dl><div className="mt-auto grid gap-2 pt-6 sm:grid-cols-2"><Link className="btn btn-primary text-sm" href={buildLocalizedPath(locale,`/robots/${robot.slug}`)}>{d.common.details}<ArrowUpRight size={16}/></Link><Link className="btn btn-secondary text-sm" href={buildContactUrl(locale,{topic:"project",product:robot.slug,source:"legacy-card"})}>{c.discussRequirement}</Link></div></div></article>;
}
