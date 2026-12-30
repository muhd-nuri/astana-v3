import type { Metadata } from "next"
import Link from "next/link"

import { PageHero } from "@/components/blocks"
import { legalDate, LegalText } from "@/components/legal-text"

export const metadata: Metadata = {
  title: "Terms of Service",
  alternates: { canonical: "/legal/terms" },
  description:
    "The agreement for using Astana POS: plans, payment, refunds, price changes and your data.",
}

export default function TermsPage() {
  return (
    <>
      <PageHero
        title="Terms of Service"
        lead={`Effective date: ${legalDate.en}.`}
      />
      <div className="wrap sec">
        <div className="prose">
          <LegalText file="terms" />
          <div style={{ marginTop: 48 }}>
            <Link href="/legal/privacy">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </>
  )
}
