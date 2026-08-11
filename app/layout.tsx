import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({variable:"--font-geist",subsets:["latin"]});

export const metadata: Metadata = {
  title: {default:"VYDE — Video editing, reimagined",template:"%s | VYDE"},
  description:"A fast, friendly video editor for Windows and macOS. Cut, caption and create without the complexity.",
  icons:{icon:"/favicon.svg",shortcut:"/favicon.svg"},
  openGraph:{title:"VYDE — Create videos. Create anything.",description:"Simple, powerful video editing for Windows and macOS.",type:"website",images:[{url:"/og.png",width:1200,height:630,alt:"VYDE video editor"}]},
  twitter:{card:"summary_large_image",title:"VYDE — Create videos. Create anything.",description:"Simple, powerful video editing for Windows and macOS.",images:["/og.png"]}
};

export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body className={geist.variable}>{children}</body></html>}
