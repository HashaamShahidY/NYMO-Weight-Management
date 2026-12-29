import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible_Next } from "next/font/google";
import type { ReactNode } from "react";
import { NymoBehaviour } from "@/components/core/NymoBehaviour";
import { SITE } from "@/lib/site/content";
// Order matters: site theme tokens, shared NYMO core, premium layer, then site-specific styles.
import "@/styles/site/theme.css";
import "@/styles/core/nymo-core.css";
import "@/styles/core/nymo-premium.css";
import "@/styles/site/site.css";

// Brief: Atkinson Hyperlegible Next. Self-hosted by Next at build time (no Google request from visitors).
const atkinson = Atkinson_Hyperlegible_Next({ subsets: ["latin"], display: "swap", variable: "--font-atkinson", adjustFontFallback: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.origin),
  title: SITE.name,
  description: SITE.strap,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#17324D" };

// Runs before first paint. "js": reveal and animation styles apply without a flash. "ask": the cookie
// notice shows at once and its buttons already work; lib/core/behaviour.js takes over when it has loaded.
const EARLY = `(function(d,k){var c=d.documentElement.classList,s=null;c.add("js");try{s=localStorage.getItem(k)}catch(e){}
if(s)return;c.add("ask");d.addEventListener("click",function(e){var b=c.contains("ask")&&e.target.closest("[data-consent]");
if(!b)return;try{localStorage.setItem(k,b.getAttribute("data-consent"))}catch(e){}c.remove("ask")})})(document,"nymo-consent")`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" className={atkinson.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: EARLY }} />
      </head>
      <body>
        {children}
        <NymoBehaviour />
      </body>
    </html>
  );
}
