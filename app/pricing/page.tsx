import type { Metadata } from "next"
import { Fragment } from "react"

import { EndCta, Faq, PageHero } from "@/components/blocks"
import { Icon } from "@/components/icon"
import { PlanCards } from "@/components/plan-cards"
import { appStore, whatsapp } from "@/lib/links"
import { comparison, plans, type Cell } from "@/lib/plans"

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Astana POS is free on Lite. Standard is RM49 and Pro is RM79 a month for each outlet, or pay for ten months and get twelve. Compare every feature.",
  alternates: { canonical: "/pricing" },
}

const questions = [
  {
    q: "Is Lite really free?",
    a: "Yes, RM0 for as long as you like. It has limits: 1 printer, 3 payment types and the last 30 days of sales history. Older sales are kept and show again if you move up.",
  },
  {
    q: "Can I try Standard or Pro first?",
    a: (
      <>
        New accounts start on Lite.{" "}
        <a
          href={whatsapp("Hi Astana POS! Can I try a paid plan first?")}
          target="_blank"
          rel="noopener"
        >
          Ask us on WhatsApp
        </a>{" "}
        if you want to try a paid plan before you pay.
      </>
    ),
  },
  {
    q: "Do I pay for each till or for each staff member?",
    a: "No. The price is per outlet. Tills and staff accounts are unlimited on every plan, and each outlet can be on a different plan.",
  },
  {
    q: "How do I pay?",
    a: "By card that renews by itself, or one payment at a time by FPX, DuitNow QR, e-wallet or card. Payments go through CHIP.",
  },
  {
    q: "Is SST included?",
    a: "SST is not added to these prices today. If that changes, it will be added at checkout.",
  },
  {
    q: "What happens if I move to a higher plan halfway?",
    a: "The new plan starts on the day you pay, at its full price. Days left on the old plan are not carried over, so the end of a paid period is the best time to move up.",
  },
  {
    q: "What happens if I stop paying?",
    a: "The day after your paid period ends, the outlet goes back to what Lite includes. Nothing is deleted, and the paid features come back when you pay again.",
  },
  {
    q: "What do I need to run it?",
    a: appStore
      ? "An Android device, iPad or iPhone for the till, and any browser for the back office."
      : "An Android tablet or phone for the till, and any browser for the back office. There is no iPhone or iPad app yet.",
  },
]

function Value({ value }: { value: Cell }) {
  if (value === true) {
    return (
      <>
        <Icon name="check" size={20} weight={2.4} />
        <span className="sr-only">Included</span>
      </>
    )
  }
  if (value === false) {
    return (
      <span className="no">
        <span aria-hidden="true">–</span>
        <span className="sr-only">Not included</span>
      </span>
    )
  }
  return value
}

export default function PricingPage() {
  return (
    <>
      <PageHero
        title="Free to start. RM49 when you need more."
        lead="The price is per outlet. Tills and staff are never counted."
      />
      <section className="sec pale">
        <div className="wrap">
          <PlanCards heading={<h2>Three plans</h2>} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2>Compare them line by line</h2>
          <table className="compare">
            <thead>
              <tr>
                <th>
                  <span className="sr-only">Feature</span>
                </th>
                {plans.map((plan) => (
                  <th key={plan.id} scope="col">
                    {plan.name}
                    <span>
                      {plan.month ? `RM${plan.month} a month` : "Free"}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.map((group) => (
                <Fragment key={group.group}>
                  <tr>
                    <th className="group" colSpan={4} scope="colgroup">
                      {group.group}
                    </th>
                  </tr>
                  {group.rows.map(([name, ...cells]) => (
                    <tr key={name}>
                      <th scope="row">{name}</th>
                      {cells.map((cell, index) => (
                        <td key={index}>
                          <Value value={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="sec sec-join">
        <div className="wrap faq-grid">
          <h2>Before you choose</h2>
          <Faq items={questions} />
        </div>
      </section>

      <EndCta />
    </>
  )
}
