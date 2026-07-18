import { redirect } from "next/navigation";
import { requireLocale } from "@/lib/i18n";
export default function ServicesRedirect({params}:{params:{locale:string}}){const locale=requireLocale(params.locale);redirect(`/${locale}/installation-service`)}
