import type { Locale } from "@/types";

export type QueryValue=string|number|boolean|null|undefined;
export type QueryInput=Record<string,QueryValue>;

export function buildUrlWithQuery(path:string,query:QueryInput={}){
  const params=new URLSearchParams();
  Object.entries(query).forEach(([key,value])=>{
    if(value===undefined||value===null||value===""||value===false)return;
    params.set(key,value===true?"1":String(value));
  });
  const value=params.toString();
  return value?`${path}?${value}`:path;
}

export function buildLocalizedPath(locale:Locale,path="",query:QueryInput={}){
  const clean=path==="/"?"":path.startsWith("/")?path:`/${path}`;
  return buildUrlWithQuery(`/${locale}${clean}`,query);
}

export function buildContactUrl(locale:Locale,query:QueryInput={}){
  return buildLocalizedPath(locale,"/contact",query);
}

export function replaceLocale(pathname:string,locale:Locale){
  const normalized=pathname.startsWith("/")?pathname:`/${pathname}`;
  return /^\/(de|en|zh)(?=\/|$)/.test(normalized)?normalized.replace(/^\/(de|en|zh)(?=\/|$)/,`/${locale}`):`/${locale}${normalized}`;
}

export function updateQuery(pathname:string,current:URLSearchParams,changes:QueryInput){
  const params=new URLSearchParams(current.toString());
  Object.entries(changes).forEach(([key,value])=>{
    if(value===undefined||value===null||value===""||value===false)params.delete(key);
    else params.set(key,value===true?"1":String(value));
  });
  const value=params.toString();
  return value?`${pathname}?${value}`:pathname;
}
