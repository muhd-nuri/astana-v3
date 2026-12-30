import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { EndCta } from "@/components/blocks"
import { CustomerLogos } from "@/components/customer-logos"
import { Cta } from "@/components/cta"
import { Device } from "@/components/device"
import { Icon, type IconName } from "@/components/icon"
import { PlanCards } from "@/components/plan-cards"
import { ProductTabs } from "@/components/product-tabs"
import { photos, screens } from "@/lib/images"
import {
  appStore,
  company,
  mcbiz,
  oldHub,
  signUp,
  siteUrl,
  town,
  whatsapp,
} from "@/lib/links"
import { plans } from "@/lib/plans"

export const metadata: Metadata = { alternates: { canonical: "/" } }

const everyday: { title: string; icon: IconName; items: string[] }[] = [
  {
    title: "At the counter",
    icon: "till",
    items: [
      "Barcode scanning",
      "Split and held bills",
      "Cash, card, DuitNow QR, e-wallet",
      "Opening and closing cash",
    ],
  },
  {
    title: "In the store room",
    icon: "box",
    items: [
      "Low inventory and reordering",
      "Suppliers and purchase orders",
      "Price labels",
      "Price changes in bulk",
    ],
  },
  {
    title: "With your team",
    icon: "people",
    items: [
      "Clock in at the till",
      "Rosters and time off",
      "Roles and passcodes",
      "Staff sales",
    ],
  },
  {
    title: "In the office",
    icon: "chart",
    items: [
      "Profit by product",
      "Busiest hours",
      "SST report",
      "Excel and PDF export",
    ],
  },
]

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#company`,
      name: company.name,
      url: siteUrl,
      telephone: company.phone,
      email: company.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: company.address[0],
        addressLocality: "Bandar Puncak Alam",
        postalCode: "42300",
        addressRegion: "Selangor",
        addressCountry: "MY",
      },
    },
    {
      "@type": "SoftwareApplication",
      name: "Astana POS",
      applicationCategory: "BusinessApplication",
      operatingSystem: appStore ? "Android, iOS, Web" : "Android, Web",
      publisher: { "@id": `${siteUrl}/#company` },
      offers: plans.map((plan) => ({
        "@type": "Offer",
        name: plan.name,
        price: plan.month,
        priceCurrency: "MYR",
        description: "Per outlet, per month",
      })),
    },
  ],
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="hero">
        <div className="hero-photo">
          <Image
            className="bg hero-wide"
            src={photos.heroTill}
            alt="A smiling cashier behind an MCBIZ till running Astana POS, with a cash drawer, a scanner and a receipt printer"
            sizes="(max-width: 1000px) 1px, 100vw"
            preload
          />
          <Image
            className="hero-narrow"
            src={photos.heroTillPhone}
            alt="A smiling cashier behind an MCBIZ till running Astana POS, with a cash drawer, a scanner and a receipt printer"
            sizes="(max-width: 1000px) 100vw, 1px"
            preload
          />
        </div>
        <div className="wrap">
          <div className="hero-text">
            <h1>Free POS system that doesn’t limit your growth</h1>
            <p className="lead">
              With unlimited staff accounts, a customer database, and direct
              online ordering — everything you need to handle busy shifts, bring
              buyers back, and boost sales.
            </p>
            <div className="btns">
              <Cta href={signUp()}>Start free</Cta>
              <Cta href={whatsapp()} look="light" icon="whatsapp">
                WhatsApp us
              </Cta>
            </div>
          </div>
        </div>
      </section>

      <CustomerLogos />

      <section className="sec sec-join">
        <div className="wrap">
          <h2>From the counter to the office.</h2>
          <ProductTabs />
        </div>
      </section>

      <section className="sec pale">
        <div className="wrap">
          <h2>A few things worth a closer look.</h2>
          <div className="hl">
            <div className="c7 dk qr">
              <Image
                className="bg"
                src={photos.tableQr}
                alt="A table with a QR code to scan and order"
                sizes="(max-width: 1000px) 100vw, 1000px"
              />
              <div className="shade" />
              <div className="tx">
                <h3>Tables that order for themselves</h3>
                <p>
                  Every table gets its own QR. Orders arrive with their add‑ons
                  and notes already written.
                </p>
                <span className="plan">Every plan</span>
              </div>
            </div>
            <div className="c5">
              <div className="tx">
                <h3>Bookings that turn up on the till</h3>
                <p>
                  Tables or staff, with a deposit if you want one. Open the
                  order when they arrive.
                </p>
                <span className="plan">Standard and Pro</span>
              </div>
              <div className="float">
                <Image
                  className="bg"
                  src={photos.tableSet}
                  alt=""
                  sizes="480px"
                />
                <Image
                  className="float-card"
                  src={screens.cardBookings}
                  alt="Today’s bookings, with one customer already arrived"
                  sizes="(max-width: 1000px) 90vw, 420px"
                />
              </div>
            </div>
            <div className="c5 dk">
              <div className="tx">
                <h3>A kitchen that can read every order</h3>
                <p>
                  Add-ons, notes and waiting time on one screen. Late orders
                  turn orange.
                </p>
                <span className="plan">Standard and Pro</span>
              </div>
              <Image
                className="flush-card"
                src={screens.cardKitchen}
                alt="Four kitchen orders with add-ons, notes and waiting time"
                sizes="(max-width: 1000px) 90vw, 480px"
              />
            </div>
            <div className="c7">
              <div className="tx">
                <h3>Commission without the calculator</h3>
                <p>
                  Put a name on a service at the till. The month’s total is
                  there when you need it.
                </p>
                <span className="plan">Standard and Pro</span>
              </div>
              <div className="float">
                <Image
                  className="bg"
                  src={photos.salonChair}
                  alt=""
                  sizes="480px"
                />
                <Image
                  className="float-card"
                  src={screens.cardCommission}
                  alt="Commission earned by two staff this month"
                  sizes="(max-width: 1000px) 90vw, 600px"
                />
              </div>
            </div>
            <div className="c4 fact">
              <Icon name="offline" size={34} weight={1.6} />
              <h3>Sells without internet</h3>
              <p>
                Bills are kept on the till and sent up when the line is back.
              </p>
              <span className="plan">Every plan</span>
            </div>
            <div className="c4 fact">
              <Icon name="document" size={34} weight={1.6} />
              <h3>LHDN e-invoice and SST</h3>
              <p>
                Customers ask for an e-invoice from their own e-receipt. SST and
                5 sen rounding are worked out for you.
              </p>
              <span className="plan">Every plan</span>
            </div>
            <div className="c4 card-pic">
              <Image
                className="points-card"
                src={screens.cardPoints}
                alt="A rewards card with 627 points"
                sizes="(max-width: 1000px) 90vw, 400px"
              />
              <h3>Points people keep</h3>
              <p>A digital card for your regulars, with tiers and rewards.</p>
              <span className="plan">Pro</span>
            </div>
          </div>
          <Link className="more-link" href="/features">
            See every feature
          </Link>
        </div>
      </section>

      <section className="say">
        <Image className="bg" src={photos.closingTime} alt="" sizes="100vw" />
        <div className="shade" />
        <div className="wrap">
          <div>
            <h2>Know how the day went, without asking around.</h2>
            <p className="lead">
              Sales, profit, staff and inventory for every outlet, open in your
              browser.
            </p>
          </div>
          <Device
            kind="laptop"
            screen={screens.officeDashboard}
            alt="Back office dashboard with sales, profit and payment methods"
            sizes="(max-width: 1000px) 130vw, 820px"
          />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2>One system, set up for what you do.</h2>
          <div className="ind">
            <Link href="/industries#shops">
              <Image
                className="bg"
                src={photos.bajuKurung}
                alt=""
                sizes="(max-width: 1000px) 100vw, 410px"
              />
              <div>
                <h3>Shops</h3>
                <p>
                  Boutiques, pharmacies, mini markets, pet shops. Barcodes,
                  labels, inventory and suppliers.
                </p>
              </div>
            </Link>
            <Link href="/industries#services">
              <Image
                className="bg"
                src={photos.mechanic}
                alt=""
                sizes="(max-width: 1000px) 100vw, 410px"
              />
              <div>
                <h3>Services</h3>
                <p>
                  Salons, workshops, laundries, clinics. Bookings, commission
                  and customer credit.
                </p>
              </div>
            </Link>
            <Link href="/industries#food">
              <Image
                className="bg"
                src={photos.laksa}
                alt=""
                sizes="(max-width: 1000px) 100vw, 600px"
              />
              <div>
                <h3>Food and drinks</h3>
                <p>
                  Cafés, restaurants, kiosks. Tables, QR ordering, kitchen and
                  pick-up screens.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="sec sec-join">
        <div className="wrap">
          <h2>And the everyday things.</h2>
          <div className="all">
            {everyday.map((column) => (
              <div key={column.title}>
                <h3>
                  <Icon name={column.icon} size={26} weight={1.7} />
                  {column.title}
                </h3>
                <ul>
                  {column.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec pale" id="plans">
        <div className="wrap">
          <PlanCards
            heading={<h2>Start free. Move up only if you need to.</h2>}
          />
          <Link className="more-link" href="/pricing">
            Compare the plans
          </Link>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2>More from Astana</h2>
          <div className="mo">
            <a href={mcbiz} target="_blank" rel="noopener">
              <span className="k">
                <Icon name="printer" size={24} />
              </span>
              <h3>MCBIZ hardware</h3>
              <Icon name="out" size={16} weight={2} />
              <p>Tills, printers and cash drawers</p>
            </a>
            <a href={town} target="_blank" rel="noopener">
              <span className="k">
                <Icon name="town" size={24} />
              </span>
              <h3>Astana Town</h3>
              <Icon name="out" size={16} weight={2} />
              <p>Help and community</p>
            </a>
            <Link href="/about#partner">
              <span className="k">
                <Icon name="handshake" size={24} />
              </span>
              <h3>Partner with us</h3>
              <Icon name="arrow" size={16} weight={2} />
              <p>Sell and support Astana</p>
            </Link>
            {(
              [
                ["Accounting", "calculator"],
                ["HRM", "people"],
                ["Payroll", "cash"],
              ] as [string, IconName][]
            ).map(([name, icon]) => (
              <div key={name}>
                <span className="k">
                  <Icon name={icon} size={24} />
                </span>
                <h3>{name}</h3>
                <span />
                <p>Coming soon</p>
              </div>
            ))}
          </div>
          <div className="old">
            <div>
              <h3>Already with Astana?</h3>
              <p className="mut">
                Your MCBIZ POS log in still works. We will help you move when
                you are ready.
              </p>
            </div>
            <div className="btns">
              <Cta href="/moving" look="light">
                About moving
              </Cta>
              <Cta href={oldHub} look="light" icon="out">
                MCBIZ POS log in
              </Cta>
            </div>
          </div>
        </div>
      </section>

      <EndCta />
    </>
  )
}
