import { notFound } from "next/navigation";
import type { Locale } from "@/types";

export const locales: Locale[] = ["de", "en", "zh"];
export const defaultLocale: Locale = "de";
export function isLocale(value: string): value is Locale { return locales.includes(value as Locale); }
export function requireLocale(value: string): Locale { if (!isLocale(value)) notFound(); return value; }
export function localizePath(path: string, locale: Locale) { return `/${locale}${path === "/" ? "" : path}`; }
