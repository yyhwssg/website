"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getCatalogCopy } from "@/content/catalog-copy";
import { isLocale } from "@/lib/i18n";
import { buildLocalizedPath } from "@/lib/urls";
export default function LocalizedNotFound(){const pathname=usePathname(),segment=pathname.split("/")[1],locale=isLocale(segment)?segment:"de",c=getCatalogCopy(locale);return <section className="grid min-h-[70vh] place-items-center bg-mist p-6"><div className="max-w-2xl text-center"><p className="eyebrow">404</p><h1 className="display mt-4">{c.notFound}</h1><p className="lead mx-auto mt-6">{c.notFoundText}</p><div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><Link className="btn btn-primary sm:!w-auto" href={buildLocalizedPath(locale)}>{c.backHome}</Link><Link className="btn btn-secondary sm:!w-auto" href={buildLocalizedPath(locale,"/robots")}>{c.allRobots}</Link><Link className="btn btn-secondary sm:!w-auto" href={buildLocalizedPath(locale,"/contact")}>{c.contact}</Link></div></div></section>}
