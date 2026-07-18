import { Bot, Cpu, ScanLine } from "lucide-react";

export function RobotVisual({variant=0,label="Abstract demo robot illustration",compact=false}:{variant?:number;label?:string;compact?:boolean}) {
  return <div role="img" aria-label={label} className={`relative overflow-hidden bg-[#eaf1f7] ${compact?"h-56":"min-h-[420px]"}`}>
    <svg viewBox="0 0 800 560" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs><linearGradient id={`g${variant}`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#155EEF"/><stop offset="1" stopColor="#67E8F9"/></linearGradient></defs>
      <path d="M0 410 L800 250 L800 560 L0 560Z" fill="#d8e3ec"/>
      <path d="M-50 140 L440 -80 L530 130 L50 350Z" fill={`url(#g${variant})`} opacity=".92"/>
      <g transform={`translate(${430+(variant%3)*18} 125)`}>
        <rect x="20" y="70" width="210" height="220" rx="24" fill="#071624"/>
        <rect x="46" y="98" width="158" height="82" rx="15" fill="#132b40"/>
        <circle cx="86" cy="139" r="16" fill="#67E8F9"/><circle cx="164" cy="139" r="16" fill="#67E8F9"/>
        <rect x="56" y="210" width="138" height="12" rx="6" fill="#155EEF"/>
        <path d="M0 290 H250 L222 365 H28Z" fill="#153047"/>
        <circle cx="54" cy="364" r="28" fill="#071624"/><circle cx="196" cy="364" r="28" fill="#071624"/>
      </g>
      <g opacity=".65" stroke="#155EEF" fill="none"><path d="M70 80H280M70 110H220M610 60v90h110"/><circle cx="610" cy="60" r="8" fill="#155EEF"/></g>
    </svg>
    <div className="absolute left-5 top-5 flex gap-2 text-blue"><Bot size={18}/><ScanLine size={18}/><Cpu size={18}/></div>
  </div>;
}
