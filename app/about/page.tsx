import type { Metadata } from "next"
import Image from "next/image"

import { EndCta, PageHero } from "@/components/blocks"
import { Cta } from "@/components/cta"
import { photos } from "@/lib/images"
import { company, mcbiz, town, whatsapp } from "@/lib/links"

export const metadata: Metadata = {
  title: "About and partners",
  description:
    "Astana Solutions (M) Sdn Bhd has made tools for small businesses in Malaysia since 2020. Read about us, or sell and support Astana as a partner.",
  alternates: { canonical: "/about" },
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Good tools for small shops."
        lead="Astana POS started in 2020 with one goal: help small business owners in Malaysia grow."
        photo={photos.friends}
        position="50% 30%"
      />

      <section className="sec">
        <div className="wrap faq-grid">
          <h2>Why we do this</h2>
          <div style={{ maxWidth: "62ch", fontSize: 21 }}>
            <p>
              Every business owner deserves the same tools as a large company.
              So we keep Astana POS affordable, and give the basics away, so you
              can think about your business and not about your system.
            </p>
            <p style={{ marginTop: 20 }}>
              We are {company.name}, in Bandar Puncak Alam, Selangor. We make
              the software, sell the hardware that goes with it, and look after
              the people who use both.
            </p>
          </div>
        </div>
      </section>

      <section className="sec pale">
        <div className="wrap">
          <h2>Three names, one company</h2>
          <div className="ind">
            <a href="/features">
              <Image
                className="bg"
                src={photos.baristas}
                alt=""
                sizes="(max-width: 1000px) 100vw, 600px"
              />
              <div>
                <h3>Astana POS</h3>
                <p>The till, the back office and QR ordering.</p>
              </div>
            </a>
            <a href={mcbiz} target="_blank" rel="noopener">
              <Image
                className="bg"
                src={photos.grocer}
                alt=""
                sizes="(max-width: 1000px) 100vw, 410px"
                style={{ objectPosition: "50% 20%" }}
              />
              <div>
                <h3>MCBIZ</h3>
                <p>Tills, printers, cash drawers and other hardware.</p>
              </div>
            </a>
            <a href={town} target="_blank" rel="noopener">
              <Image
                className="bg"
                src={photos.cafe}
                alt=""
                sizes="(max-width: 1000px) 100vw, 600px"
              />
              <div>
                <h3>Astana Town</h3>
                <p>Help and a community for people who use Astana.</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      <section className="sec night" id="partner">
        <div className="wrap">
          <div className="pair">
            <div>
              <h2>Sell and support Astana in your area.</h2>
              <p className="lead">
                We work with resellers, distributors and affiliates across
                Malaysia.
              </p>
              <div className="btns" style={{ marginTop: 32 }}>
                <Cta
                  href={whatsapp(
                    "Hi Astana POS! I would like to become a partner."
                  )}
                  icon="whatsapp"
                >
                  Talk about partnering
                </Cta>
              </div>
            </div>
            <div className="pair-photo">
              <Image
                className="bg"
                src={photos.boutique}
                alt=""
                sizes="(max-width: 1000px) 100vw, 720px"
                style={{ objectPosition: "56% 40%" }}
              />
            </div>
          </div>
        </div>
      </section>

      <EndCta />
    </>
  )
}
