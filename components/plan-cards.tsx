"use client"

import { useState } from "react"

import { Cta } from "@/components/cta"
import { Icon } from "@/components/icon"
import { signUp, type Term } from "@/lib/links"
import { plans } from "@/lib/plans"

export function PlanCards({ heading }: { heading: React.ReactNode }) {
  const [term, setTerm] = useState<Term>("month")
  return (
    <>
      <div className="plans-top">
        {heading}
        <div className="toggle" role="group" aria-label="Billing period">
          <button
            type="button"
            aria-pressed={term === "month"}
            onClick={() => setTerm("month")}
          >
            Monthly
          </button>
          <button
            type="button"
            aria-pressed={term === "year"}
            onClick={() => setTerm("year")}
          >
            Yearly, 2 months free
          </button>
        </div>
      </div>
      <div className="pr">
        {plans.map((plan) => (
          <div className="p" key={plan.id}>
            <h3>{plan.name}</h3>
            <b aria-live="polite">RM{plan[term]}</b>
            <p className="mut">
              {plan.id === "lite"
                ? "per outlet, for as long as you like"
                : `per outlet, a ${term}`}
            </p>
            <ul>
              {plan.points.map((point) => (
                <li key={point}>
                  <Icon name="check" size={18} weight={2.4} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <Cta
              href={signUp(plan.id, term)}
              look={plan.id === "lite" ? "green" : "light"}
            >
              {plan.cta}
            </Cta>
          </div>
        ))}
      </div>
    </>
  )
}
