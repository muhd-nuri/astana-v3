import type { Metadata } from "next"
import Image from "next/image"

import { EndCta, PageHero } from "@/components/blocks"
import { Cta } from "@/components/cta"
import { Pair } from "@/components/pair"
import { ShopTabs } from "@/components/shop-tabs"
import { photos } from "@/lib/images"
import { signUp, whatsapp } from "@/lib/links"

export const metadata: Metadata = {
  title: "Industries",
  description:
    "How Astana POS is set up for boutiques, mini markets, pharmacies, salons, workshops, laundries, cafés and restaurants in Malaysia.",
  alternates: { canonical: "/industries" },
}

const photoSizes = "(max-width: 1000px) 100vw, 720px"

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        title="Set up for the shop you run."
        lead="A salon and a mini market don’t work the same way, so their tills don’t look the same either."
        photo={photos.boutique}
        position="56% 40%"
      >
        <Cta href={signUp()}>Start free</Cta>
        <Cta
          href={whatsapp(
            "Hi Astana POS! I would like to check if it suits my kind of business."
          )}
          look="glass"
          icon="whatsapp"
        >
          Ask about your shop
        </Cta>
      </PageHero>

      <section className="sec">
        <div className="wrap">
          <h2>Pick a shop, see its till.</h2>
          <ShopTabs />
        </div>
      </section>

      <section className="sec pale" id="shops">
        <div className="wrap">
          <Pair
            title="Shops"
            text="Boutiques, pharmacies, mini markets, grocers, pet shops and dealers."
            points={[
              "Barcode scanning and labels you print yourself",
              "Inventory, suppliers, purchase orders and expiry dates, from Standard",
              "Price levels for agents and dealers, from Standard",
              "Transfers between outlets, from Standard",
            ]}
          >
            <div className="pair-photo">
              <Image
                className="bg"
                src={photos.grocer}
                alt="A grocer scans a packet at the counter"
                sizes={photoSizes}
                style={{ objectPosition: "50% 22%" }}
              />
            </div>
          </Pair>
        </div>
      </section>

      <section className="sec" id="services">
        <div className="wrap">
          <Pair
            flip
            title="Services"
            text="Salons, barbers, workshops, laundries, car washes, gyms and clinics."
            points={[
              "Bookings by staff, with a deposit if you want one, from Standard",
              "Commission for the person who did the work, from Standard",
              "Customer credit for regulars who pay later, from Standard",
              "Points and tiers for people who return, with Pro",
            ]}
          >
            <div className="pair-photo">
              <Image
                className="bg"
                src={photos.barber}
                alt="A barber trims a customer’s hair"
                sizes={photoSizes}
                style={{ objectPosition: "50% 26%" }}
              />
            </div>
          </Pair>
        </div>
      </section>

      <section className="sec pale" id="food">
        <div className="wrap">
          <Pair
            title="Food and drinks"
            text="Cafés, restaurants, kiosks and stalls."
            points={[
              "Tables, takeaway and delivery on one till",
              "QR ordering at the table, on every plan",
              "Split bill, kitchen display and pick-up numbers, from Standard",
              "Recipes and scheduled menus, with Pro",
            ]}
          >
            <div className="pair-photo">
              <Image
                className="bg"
                src={photos.kitchen}
                alt="A cook in food-safe gloves plates nasi lemak with tongs"
                sizes={photoSizes}
                style={{ objectPosition: "72% 50%" }}
              />
            </div>
          </Pair>
        </div>
      </section>

      <EndCta
        title="Not on the list?"
        text="Tell us what you sell. If Astana POS doesn’t suit it, we will say so."
        photo={photos.salon}
      />
    </>
  )
}
