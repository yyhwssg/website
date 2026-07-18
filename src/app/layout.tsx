import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = { metadataBase:new URL(process.env.SITE_URL||"https://www.vtw-robotics.ai"), title:{default:"VTV Robotics",template:"%s | VTV Robotics"}, description:"Robot sales, software integration, European deployment and project-specific service." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html><body>{children}</body></html> }
