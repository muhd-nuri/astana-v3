import type { Metadata } from "next"

import { PageHero } from "@/components/blocks"
import { SoroBlog } from "@/components/soro-blog"

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Practical guides on selling, inventory, payments and customers for small businesses in Malaysia.",
}

export default function BlogPage() {
  return (
    <>
      <PageHero
        title="Notes on running a shop."
        lead="Selling, inventory, payments and customers, for small businesses in Malaysia."
      />
      <section className="sec">
        <div className="wrap" style={{ minHeight: 480 }}>
          <SoroBlog />
        </div>
      </section>
    </>
  )
}
