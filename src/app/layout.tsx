import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = { metadataBase:new URL(process.env.SITE_URL||"http://localhost:3000"), title:{default:"VTV Robotics",template:"%s | VTV Robotics"}, description:"China-Europe Robotics Industry Platform" };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html><body>{children}</body></html> }
