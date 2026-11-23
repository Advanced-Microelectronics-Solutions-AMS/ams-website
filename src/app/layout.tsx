import type { Metadata } from "next";
import "./globals.css";
import { Header, Footer } from "@/components/site";
export const metadata:Metadata={metadataBase:new URL("https://amsolutions.my"),title:{default:"AMS | Intelligence Behind Every Infrastructure",template:"%s | AMS"},description:"Connect facility management, real-time IoT monitoring and AI-assisted intelligence with Senshost by AMS.",openGraph:{title:"AMS | Intelligence Behind Every Infrastructure",description:"Connected facility operations by AMS.",type:"website",images:["/manus-storage/facility-network-hero_1e2dfea3.webp"]},alternates:{canonical:"/"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><a className="skip-link" href="#main-content">Skip to content</a><Header/>{children}<Footer/></body></html>}
