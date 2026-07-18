import { AlertTriangle } from "lucide-react";
import { getCatalogCopy } from "@/content/catalog-copy";
import type { Locale } from "@/types";

export function DemoNotice({locale,product=false,compact=false}:{locale:Locale;product?:boolean;compact?:boolean}){
  const c=getCatalogCopy(locale);
  return <div data-testid={product?"product-demo-notice":"demo-notice"} className={`border-l-4 border-amber-500 bg-amber-50 text-amber-950 ${compact?"px-4 py-3 text-xs":"px-5 py-4 text-sm"}`}><div className="flex items-start gap-3"><AlertTriangle className="mt-0.5 shrink-0" size={18}/><p className="font-bold leading-6">{product?c.productNotice:c.demoNotice}</p></div></div>
}
