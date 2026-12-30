import type { Metadata } from "next"
import Link from "next/link"

import { PageHero } from "@/components/blocks"
import { legalDate, LegalText } from "@/components/legal-text"

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/legal/privacy" },
  description:
    "What personal data Astana POS handles, why, who can see it, and what you can ask us to do with it.",
}

/** English and Malay on one page: the PDPA asks for the notice in both. */
export default function PrivacyPage() {
  return (
    <>
      <PageHero
        title="Privacy Policy"
        lead={`Effective date: ${legalDate.en}.`}
      />
      <div className="wrap sec">
        <div className="prose">
          <p>
            <a href="#bahasa-melayu" lang="ms">
              Baca dalam Bahasa Melayu
            </a>
          </p>
          <LegalText file="privacy" />
          <div id="bahasa-melayu" lang="ms" className="translation">
            <h2>Dasar Privasi Astana POS</h2>
            <p>Tarikh berkuat kuasa: {legalDate.ms}.</p>
            <LegalText file="privacy-ms" heading="h3" />
          </div>
          <div style={{ marginTop: 48 }}>
            <Link href="/legal/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </>
  )
}
