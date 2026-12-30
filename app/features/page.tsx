import Image from "next/image"
import type { Metadata } from "next"

import { EndCta, PageHero } from "@/components/blocks"
import { Cta } from "@/components/cta"
import { Device } from "@/components/device"
import { Icon } from "@/components/icon"
import { Pair } from "@/components/pair"
import { StoreLinks } from "@/components/store-links"
import { photos, screens } from "@/lib/images"
import { appStore, mcbiz, signUp } from "@/lib/links"

export const metadata: Metadata = {
  title: "Features",
  description:
    "Tables, split bills, QR ordering, kitchen display, inventory, timesheets, loyalty, reports, SST and LHDN e-invoice. See each part of Astana POS and which plan has it.",
  alternates: { canonical: "/features" },
}

const jumps = [
  ["Selling", "sell"],
  ["QR ordering", "qr"],
  ["Kitchen and queue", "kitchen"],
  ["Back office", "office"],
  ["Inventory", "inventory"],
  ["Staff", "staff"],
  ["Customers", "customers"],
  ["Tax and e-invoice", "tax"],
  ["Hardware", "hardware"],
]

const half = "(max-width: 1000px) 95vw, 700px"
const third = "(max-width: 700px) 210px, 270px"

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        title="Everything the shop needs, and where to find it."
        lead="Each part of Astana POS, with the plan it comes in."
        photo={photos.wholeShop}
        position="72% 40%"
      >
        <Cta href={signUp()}>Start free</Cta>
        <Cta href="/pricing" look="glass">
          See prices
        </Cta>
      </PageHero>

      <nav className="jump" aria-label="On this page">
        <div className="wrap">
          {jumps.map(([label, id]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </div>
      </nav>

      <section className="sec jumped" id="sell">
        <div className="wrap">
          <Pair
            title="Selling at the counter"
            text={`One till app for ${appStore ? "Android, iPad and iPhone" : "Android tablets and phones"}. Dine-in, takeaway and delivery sit side by side.`}
            plan="Every plan. Split bill from Standard"
            points={[
              "Tables that show what is served, not sent or waiting to pay",
              "Options, add-ons and remarks on each item",
              "Cash, card, DuitNow QR and e-wallet, with the change worked out",
              "Refunds, reprints and discounts from the receipt",
              "Keeps selling without internet and catches up later",
            ]}
          >
            <Device
              kind="tablet"
              screen={screens.tillTables}
              alt="Table plan with indoor and outdoor tables, their totals and what each is waiting for"
              sizes={half}
            />
          </Pair>
          <div className="screens-2">
            <div>
              <Device
                kind="tablet"
                screen={screens.tillSplitBill}
                alt="A bill split between two people, one of them already paid"
                sizes={half}
              />
              <h3>Split a bill, pay in turns</h3>
              <p className="mut">
                Equally or by amount. The table stays open until the last person
                pays.
              </p>
              <span className="plan">Standard and Pro</span>
            </div>
            <div>
              <Device
                kind="tablet"
                screen={screens.tillShift}
                alt="Counter page with the opening float, cash sales and the cash expected in the drawer"
                sizes={half}
              />
              <h3>Close the counter with a number to check</h3>
              <p className="mut">
                Opening float, cash in and out, and what should be in the
                drawer.
              </p>
              <span className="plan">Every plan</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sec pale jumped" id="qr">
        <div className="wrap">
          <h2>Customers order on their own phone</h2>
          <p className="lead mut" style={{ marginTop: 18 }}>
            A QR on each table, or a link for pick-up. There is no app to
            install, and it is free on every plan.
          </p>
          {/* On a phone this row scrolls sideways, so the keyboard must reach it. */}
          <div
            className="phones"
            role="group"
            aria-label="Three steps of ordering by phone"
            tabIndex={0}
          >
            <figure>
              <Device
                kind="phone"
                screen={screens.qrMenu}
                alt="Menu on a phone after scanning the QR at table 5"
                sizes={third}
              />
              <p>Scan and choose</p>
            </figure>
            <figure>
              <Device
                kind="phone"
                screen={screens.qrCart}
                alt="An order of four dishes, ready to send"
                sizes={third}
              />
              <p>Send the order</p>
            </figure>
            <figure>
              <Device
                kind="phone"
                screen={screens.onlinePickup}
                alt="A pick-up number for an order placed online"
                sizes={third}
              />
              <p>Or order ahead and collect</p>
            </figure>
          </div>
        </div>
      </section>

      <section className="sec night jumped" id="kitchen">
        <div className="wrap">
          <h2>Kitchen and queue screens</h2>
          <p className="lead" style={{ marginTop: 18 }}>
            Any tablet or TV can be one. Orders appear the moment they are sent.
          </p>
          <div className="screens-2">
            <div>
              <Device
                kind="tablet"
                screen={screens.kitchenDisplay}
                alt="Kitchen display with eight orders and how long each has waited"
                sizes={half}
                dark
              />
              <h3>Kitchen display</h3>
              <p className="mut">
                Add-ons and notes under each dish. Tap Done and the order leaves
                the screen.
              </p>
              <span className="plan">Standard and Pro</span>
            </div>
            <div>
              <Device
                kind="tablet"
                screen={screens.queueDisplay}
                alt="Queue screen with numbers being prepared and numbers ready to collect"
                sizes={half}
                dark
              />
              <h3>Pick-up numbers</h3>
              <p className="mut">
                Customers watch for their number instead of asking at the
                counter.
              </p>
              <span className="plan">Standard and Pro</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sec jumped" id="office">
        <div className="wrap">
          <Pair
            title="The back office, in your browser"
            text="Change a price at home and send it to every till. See how each outlet did without calling anyone."
            plan="Every plan. The full report set with Pro"
            points={[
              "Sales, products, payments, refunds and tax reports",
              "Busiest hours, profit and order types",
              "Several outlets in one account",
              "Breakfast, lunch and tea menus that switch by themselves, with Pro",
            ]}
          >
            <Device
              kind="laptop"
              screen={screens.officeHourlySales}
              alt="Hourly sales report with the busiest hours of the day"
              sizes={half}
            />
          </Pair>
        </div>
      </section>

      <section className="sec pale jumped" id="inventory">
        <div className="wrap">
          <Pair
            flip
            title="Inventory that explains itself"
            text="What is on the shelf, what is running low and what is about to expire."
            plan="Standard and Pro. Recipes and inventory counts with Pro"
            points={[
              "Purchase orders, goods received and supplier invoices",
              "Transfers between outlets",
              "A reordering list with draft orders",
              "Barcode and price labels",
            ]}
          >
            <Device
              kind="laptop"
              screen={screens.officeStock}
              alt="Available inventory with value on hand, low items and items close to expiry"
              sizes={half}
            />
          </Pair>
        </div>
      </section>

      <section className="sec jumped" id="staff">
        <div className="wrap">
          <h2>Staff time, pay and permissions</h2>
          <div className="hl">
            <div className="c6 pale-card">
              <div className="tx">
                <h3>Rosters with the cost on top</h3>
                <p>
                  Plan the week and see the hours and wages before you publish
                  it.
                </p>
                <span className="plan">Standard and Pro</span>
              </div>
              <Image
                className="flush-card"
                src={screens.cardRosters}
                alt="Weekly roster with hours and cost for each person"
                sizes="(max-width: 1000px) 90vw, 600px"
              />
            </div>
            <div className="c6 pale-card">
              <div className="tx">
                <h3>Decide who can do what</h3>
                <p>
                  Refunds, discounts, voids and price changes, set by role and
                  locked by passcode.
                </p>
                <span className="plan">
                  Every plan. Your own roles with Pro
                </span>
              </div>
              <Image
                className="flush-card"
                src={screens.cardRoles}
                alt="What the owner, manager, cashier, waiter, kitchen and bookkeeper can do"
                sizes="(max-width: 1000px) 90vw, 600px"
              />
            </div>
            <div className="c4 fact pale-card">
              <h3>Timesheets</h3>
              <p>
                Staff clock in at the till. Hours and overtime are ready to
                export for payroll.
              </p>
              <span className="plan">Standard and Pro</span>
            </div>
            <div className="c4 fact pale-card">
              <h3>Commission</h3>
              <p>Counted per service or product, for the person who did it.</p>
              <span className="plan">Standard and Pro</span>
            </div>
            <div className="c4 fact pale-card">
              <h3>Staff sales</h3>
              <p>Who sold what, by day, week or outlet.</p>
              <span className="plan">Standard and Pro</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sec pale jumped" id="customers">
        <div className="wrap">
          <Pair
            title="Customers who come back"
            text="Every visit, the usual order and that note about no peanuts, on the till when they walk in."
            plan="Customer database on every plan"
            points={[
              "Bookings by table or by staff, with deposits, from Standard",
              "Customer credit for people who pay later, from Standard",
              "Points, tiers and a digital card, with Pro",
              "Vouchers and campaigns, with Pro",
            ]}
          >
            <Device
              kind="tablet"
              screen={screens.tillCustomers}
              alt="A customer’s visits, total spent, notes and points"
              sizes={half}
            />
          </Pair>
        </div>
      </section>

      <section className="sec jumped" id="tax">
        <div className="wrap">
          <Pair
            flip
            title="SST and LHDN e-invoice"
            text="Made for the way shops in Malaysia have to keep their books."
            plan="E-invoice on every plan"
            points={[
              "SST worked out on every bill, with a report for the return",
              "Totals rounded to 5 sen",
              "Customers ask for an e-invoice from their own e-receipt",
              "DuitNow QR and e-wallets as payment types",
            ]}
          >
            <Device
              kind="laptop"
              screen={screens.officeSst}
              alt="SST report with taxable sales and SST collected by day"
              sizes={half}
            />
          </Pair>
        </div>
      </section>

      <section className="sec sec-join jumped" id="hardware">
        <div className="wrap">
          <div className="old" style={{ marginTop: 0 }}>
            <div style={{ maxWidth: "62ch" }}>
              <h2>Use what you have, or buy it from us</h2>
              <p className="mut" style={{ marginTop: 14 }}>
                Receipt and kitchen printers by network, Bluetooth, USB or built
                in, cash drawers and customer displays. If you need new ones,
                MCBIZ is our hardware shop.
              </p>
            </div>
            <Cta href={mcbiz} look="light" icon="out">
              Visit MCBIZ
            </Cta>
          </div>
          <p
            className="mut"
            style={{ marginTop: 28, display: "flex", gap: 12 }}
          >
            <span style={{ flex: "none", marginTop: 4 }}>
              <Icon name="till" size={22} />
            </span>
            {appStore
              ? "The till runs on Android, iPad and iPhone. The back office opens in any browser."
              : "The till runs on Android. The back office opens in any browser. There is no iPhone or iPad app yet."}
          </p>
          <StoreLinks />
        </div>
      </section>

      <EndCta photo={photos.homeShop} />
    </>
  )
}
