import type { MetadataRoute } from "next";
export default function robots():MetadataRoute.Robots{const internal=process.env.INTERNAL_DEMO!=="false";return internal?{rules:{userAgent:"*",disallow:"/"}}:{rules:{userAgent:"*",allow:"/"},sitemap:`${process.env.SITE_URL||"https://www.vtw-robotics.ai"}/sitemap.xml`}}
