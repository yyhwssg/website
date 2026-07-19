import "./globals.css";
import type { Metadata } from "next";
const internal=process.env.INTERNAL_DEMO!=="false";
export const metadata: Metadata = { metadataBase:new URL(process.env.SITE_URL||"https://www.vtw-robotics.ai"), title:{default:"VTW Robotics",template:"%s | VTW Robotics"}, description:"Robot sales, software integration, European deployment and project-specific service.",robots:{index:!internal,follow:!internal} };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html><body>{children}</body></html> }
