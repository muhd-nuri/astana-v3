import type { Metadata } from "next"
import Link from "next/link"

import { PageHero } from "@/components/blocks"
import { Cta } from "@/components/cta"
import { Icon } from "@/components/icon"
import { company, map, oldHub, whatsapp } from "@/lib/links"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Message Astana POS on WhatsApp, call, email, or visit us in Bandar Puncak Alam, Selangor.",
  alternates: { canonical: "/contact" },
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Talk to a person."
        lead={`WhatsApp is the fastest way. We answer ${company.hours}.`}
      />
      <section className="sec">
        <div className="wrap contact">
          <div className="contact-main">
            <Icon name="whatsapp" size={44} weight={1.5} />
            <h2>{company.whatsapp}</h2>
            <p>Ask a question, or ask to be shown around the till.</p>
            <Cta href={whatsapp()} look="light" icon="whatsapp">
              Open WhatsApp
            </Cta>
          </div>
          <div>
            <Icon name="phone" size={28} />
            <h3>Call or email</h3>
            <p>
              <a href={`tel:${company.phone.replace(/\s/g, "")}`}>
                {company.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </p>
          </div>
          <div>
            <Icon name="pin" size={28} />
            <h3>Visit</h3>
            <p>
              {company.address.map((line) => (
                <span key={line} style={{ display: "block" }}>
                  {line}
                </span>
              ))}
            </p>
            <p>
              <a href={map} target="_blank" rel="noopener">
                Open in Google Maps
              </a>
            </p>
          </div>
        </div>
        <div className="wrap">
          <div className="old">
            <div>
              <h3>Use the old Astana POS?</h3>
              <p className="mut">
                Your log in hasn’t moved. Read about{" "}
                <Link
                  className="more-link"
                  style={{ margin: 0 }}
                  href="/moving"
                >
                  moving to the new one
                </Link>{" "}
                when you are ready.
              </p>
            </div>
            <Cta href={oldHub} look="light" icon="out">
              Old Astana POS log in
            </Cta>
          </div>
        </div>
      </section>
    </>
  )
}
