import type { Metadata, Viewport } from "next"
import { Instrument_Sans } from "next/font/google"

import "./globals.css"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { isLiveSite, siteUrl } from "@/lib/links"

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  robots: isLiveSite ? undefined : { index: false, follow: false },
  title: {
    default: "Free POS system that doesn’t limit your growth | Astana POS",
    template: "%s | Astana POS",
  },
  description:
    "With unlimited staff accounts, a customer database, and direct online ordering — everything you need to handle busy shifts, bring buyers back, and boost sales.",
  openGraph: {
    type: "website",
    siteName: "Astana POS",
    locale: "en_MY",
  },
  twitter: { card: "summary_large_image" },
}

export const viewport: Viewport = { themeColor: "#10201a" }

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={instrument.variable}
      data-scroll-behavior="smooth"
    >
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  )
}
