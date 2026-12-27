"use client"

import { useRef, useState } from "react"

import { Cta } from "@/components/cta"
import { Icon } from "@/components/icon"
import { signUp, type Term } from "@/lib/links"
import { plans } from "@/lib/plans"
import { cn } from "@/lib/utils"

/** A price whose digits roll to the new number. */
function Price({ value }: { value: number }) {
  const digits = String(value).padStart(3, " ").split("")
  return (
    <>
      <p className="sr-only" aria-live="polite">
        RM{value}
      </p>
      <div className="price" aria-hidden="true">
        RM
        {digits.map((digit, place) => (
          <span key={place} className={cn("digit", digit === " " && "is-off")}>
            <span style={{ "--digit": Number(digit) } as React.CSSProperties}>
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((number) => (
                <i key={number}>{number}</i>
              ))}
            </span>
          </span>
        ))}
      </div>
    </>
  )
}

export function PlanCards({ heading }: { heading: React.ReactNode }) {
  const [term, setTerm] = useState<Term>("month")
  const [shown, setShown] = useState(0)
  const row = useRef<HTMLDivElement>(null)

  // On small screens the cards sit in a row; the dots follow the one in view.
  const follow = () => {
    const element = row.current
    if (!element) return
    const end = element.scrollWidth - element.clientWidth
    setShown(
      end > 0 ? Math.round((element.scrollLeft / end) * (plans.length - 1)) : 0
    )
  }

  return (
    <>
      <div className="plans-top">
        {heading}
        <div
          className="toggle"
          data-term={term}
          role="group"
          aria-label="Billing period"
        >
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
      <div className="pr" ref={row} onScroll={follow}>
        {plans.map((plan) => (
          <div className="p" key={plan.id}>
            <h3>{plan.name}</h3>
            <Price value={plan[term]} />
            <p className="mut">
              {plan.id === "lite" ? (
                "per outlet, for as long as you like"
              ) : (
                <>
                  per outlet, a{" "}
                  <span className="swap" key={term}>
                    {term}
                  </span>
                </>
              )}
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
      <div className="dots" aria-hidden="true">
        {plans.map((plan, index) => (
          <span key={plan.id} className={cn(index === shown && "is-on")} />
        ))}
      </div>
    </>
  )
}
