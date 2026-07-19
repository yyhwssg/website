const shapes:Record<string,JSX.Element>={
  humanoid:<><circle cx="160" cy="72" r="32"/><path d="M125 112h70l18 128h-40l-5 115h-22l-5-115h-40z"/><path d="m125 132-54 116M195 132l54 116"/></>,
  quadruped:<><rect x="78" y="142" width="174" height="82" rx="28"/><path d="M105 214 82 325M145 218l-8 107M205 218l8 107M240 214l28 111"/><circle cx="274" cy="143" r="30"/></>,
  cleaning:<><path d="M58 246h244l-26 87H82z"/><path d="M105 246v-98h116l28 98"/><rect x="128" y="171" width="68" height="38" rx="4"/></>,
  delivery:<><path d="M90 98h160l28 235H62z"/><path d="M103 154h134M91 224h160"/><circle cx="105" cy="341" r="17"/><circle cx="235" cy="341" r="17"/></>,
  amr:<><path d="M55 218h250l-18 105H73z"/><rect x="95" y="165" width="170" height="60" rx="8"/><circle cx="111" cy="329" r="17"/><circle cx="249" cy="329" r="17"/></>,
  medical:<><path d="M82 117h196v207H82z"/><path d="M110 179h140M110 238h140"/><path d="M180 56v72M144 92h72"/><circle cx="119" cy="334" r="16"/><circle cx="241" cy="334" r="16"/></>,
  reception:<><circle cx="180" cy="82" r="48"/><path d="M103 154h154l31 175H72z"/><circle cx="162" cy="77" r="7"/><circle cx="198" cy="77" r="7"/><path d="M158 101h44"/></>,
  inspection:<><path d="M70 220h220l-20 96H90z"/><rect x="112" y="160" width="136" height="68" rx="8"/><path d="M180 160V92"/><circle cx="180" cy="77" r="19"/><circle cx="115" cy="322" r="20"/><circle cx="245" cy="322" r="20"/></>
};
import { getCatalogCopy } from "@/content/catalog-copy";
import type { Locale } from "@/types";
export function CatalogProductVisual({type,label,brand,locale,color="#155EEF",compact=false}:{type:string;label:string;brand:string;locale:Locale;color?:string;compact?:boolean}){const c=getCatalogCopy(locale);
  return <div role="img" aria-label={`${label} — ${c.genericDemoIllustration}`} className={`technical-grid relative overflow-hidden bg-[#edf1f4] ${compact?"h-52":"min-h-[390px]"}`}>
    <div className="absolute inset-y-0 left-0 w-2" style={{backgroundColor:color}}/><svg viewBox="0 0 360 390" className="absolute inset-0 h-full w-full" aria-hidden="true"><g fill="#d8e1e8" stroke="#071624" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round">{shapes[type]||shapes.amr}</g><path d="M32 356h296" stroke={color} strokeWidth="3"/></svg>
    <span className="absolute left-5 top-5 border border-ink/15 bg-white px-3 py-2 text-[10px] font-black uppercase tracking-[.12em]">{c.demoVisual}</span><span className="absolute bottom-4 right-5 text-xs font-black uppercase tracking-[.12em] text-slate-500">{brand}</span>
  </div>
}
