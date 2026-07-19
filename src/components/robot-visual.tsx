import { ScanLine } from "lucide-react";
import { getCatalogCopy } from "@/content/catalog-copy";
import type { Locale } from "@/types";

export function RobotVisual({variant=0,label,compact=false,locale}:{variant?:number;label?:string;compact?:boolean;locale:Locale}) {
  const c=getCatalogCopy(locale),accent=["#155EEF","#0E7490","#2563EB","#1D4ED8"][variant%4];
  return <div role="img" aria-label={label} className={`technical-grid relative overflow-hidden bg-[#E8EDF2] ${compact?"h-[290px]":"min-h-[500px]"}`}>
    <svg viewBox="0 0 820 600" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <path d="M0 470 L820 330 L820 600 L0 600Z" fill="#CFD8E1"/>
      <path d="M0 0H250L90 600H0Z" fill={accent}/>
      <g transform={`translate(${420+(variant%3)*18} 92)`}>
        <ellipse cx="118" cy="438" rx="185" ry="34" fill="#071624" opacity=".14"/>
        <path d="M30 330H270L248 430H52Z" fill="#071624"/>
        <rect x="50" y="208" width="200" height="142" rx="8" fill="#10283A"/>
        <rect x="73" y="228" width="154" height="68" rx="4" fill="#071624"/>
        <circle cx="103" cy="262" r="13" fill="#67E8F9"/><circle cx="197" cy="262" r="13" fill="#67E8F9"/>
        <rect x="104" y="316" width="92" height="8" fill={accent}/>
        <path d="M90 208V112H212V208" fill="#162F42"/>
        <rect x="111" y="76" width="80" height="48" rx="4" fill="#071624"/>
        <circle cx="151" cy="75" r="20" fill="#10283A"/><circle cx="151" cy="75" r="7" fill="#67E8F9"/>
        <circle cx="83" cy="431" r="30" fill="#132A3D"/><circle cx="219" cy="431" r="30" fill="#132A3D"/>
      </g>
      <g fill="none" stroke={accent} strokeWidth="2" opacity=".6"><path d="M305 75H430M305 98H385"/><path d="M690 90v110h80"/><circle cx="690" cy="90" r="7" fill={accent}/></g>
      <text x="292" y="540" fill="#5A6C7D" fontSize="13" fontFamily="Arial" letterSpacing="3">SYSTEM / FIELD / SERVICE</text>
    </svg>
    <div className="absolute left-5 right-5 top-5 flex max-w-max items-start gap-2 border border-ink/15 bg-white/80 px-3 py-2 text-[11px] font-bold uppercase leading-4 tracking-[.12em] text-ink"><ScanLine size={16} className="mt-px shrink-0 text-blue"/><span>{c.demoVisual} · {c.noProductClaim}</span></div>
  </div>;
}
