import type { Metadata } from "next";
import { Geist, IBM_Plex_Mono, Newsreader } from "next/font/google";
import { Header } from "@/components/Header";
import { Rail } from "@/components/Rail";
import { site } from "@/content/site";
import "./globals.css";

const serif = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", axes: ["opsz"] });
const sans = Geist({ subsets: ["latin"], variable: "--font-geist" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, full-stack AI engineer`, template: `%s | ${site.name}` },
  description:
    "Full-stack AI engineer. Built FixCars.ai, a live car-diagnostics agent on LangGraph and GPT-4o. Looking for forward deployed and AI engineering roles.",
  openGraph: { type: "website", siteName: site.name },
  twitter: { card: "summary_large_image" },
};

// Light is the default. Dark applies only when the visitor has chosen it.
const themeScript = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-paper focus:px-3 focus:py-2">
          Skip to content
        </a>
        <div className="max-w-[1100px] px-5 pb-24 sm:px-8 lg:ml-[max(0px,calc((100vw-1100px)*0.3))]">
          <Header />
          <div className="pt-14 lg:grid lg:grid-cols-[minmax(0,1fr)_216px] lg:gap-x-16 lg:pt-16">
            <main id="main" tabIndex={-1} className="min-w-0 outline-none">{children}</main>
            <Rail />
          </div>
        </div>
      </body>
    </html>
  );
}
