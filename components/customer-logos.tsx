"use client"

import { useState } from "react"
import Image from "next/image"

import { Icon } from "@/components/icon"
import { customers } from "@/lib/customers"

/** Two slow rows of customer logos that drift in opposite directions. */
export function CustomerLogos() {
  const [playing, setPlaying] = useState(true)
  return (
    <section className="logos" data-paused={!playing || undefined}>
      <div className="wrap logos-top">
        <h2>Some of the businesses we serve</h2>
        <button
          type="button"
          aria-label={playing ? "Pause the logos" : "Play the logos"}
          onClick={() => setPlaying(!playing)}
        >
          <Icon name={playing ? "pause" : "play"} size={16} weight={2.4} />
        </button>
      </div>
      {customers.map((row, index) => (
        <div className="logos-row" key={index}>
          {/* The second copy only fills the gap as the first one leaves. */}
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy || undefined}>
              {row.map((customer) => (
                <li key={customer.name}>
                  <Image
                    src={customer.logo}
                    alt={copy ? "" : customer.name}
                    style={{ width: customer.width }}
                    unoptimized
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      ))}
    </section>
  )
}
