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
    default:
      "Astana POS: selling, stock, staff and reports for shops in Malaysia",
    template: "%s | Astana POS",
  },
  description:
    "A till for Android tablets and phones, a web back office and QR ordering, for shops, services and food businesses in Malaysia. Free to start.",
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
