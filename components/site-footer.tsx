import Image from "next/image"
import Link from "next/link"

import { brand } from "@/lib/images"
import { company, mcbiz, oldHub, town, whatsapp } from "@/lib/links"

export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="fgrid">
          <div className="fbrand">
            <Image
              className="flogo"
              src={brand.astanaPosWhite}
              alt="Astana POS"
              sizes="210px"
            />
            <p>Till, back office and QR ordering for shops in Malaysia.</p>
            <a href={whatsapp()} target="_blank" rel="noopener">
              WhatsApp {company.whatsapp}
            </a>
          </div>
          <div>
            <h2>Products</h2>
            <Link href="/features">Astana POS</Link>
            <a href={mcbiz}>Hardware (MCBIZ)</a>
            {["Accounting", "HRM", "Payroll"].map((name) => (
              <span key={name}>
                {name} <em className="soon">Coming soon</em>
              </span>
            ))}
          </div>
          <div>
            <h2>Explore</h2>
            <Link href="/features">Features</Link>
            <Link href="/industries">Industries</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/blog">Blog</Link>
            <a href={town}>Astana Town</a>
          </div>
          <div>
            <h2>Company</h2>
            <Link href="/about">About</Link>
            <Link href="/about#partner">Partner</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/moving">Moving from the old POS</Link>
            <a href={oldHub}>Old Astana POS log in</a>
          </div>
        </div>
        <div className="legal">
          <span>
            © {new Date().getFullYear()} {company.name} ({company.registration})
          </span>
          <span>
            <Link href="/legal/privacy">Privacy</Link>
            <Link href="/legal/terms">Terms</Link>
          </span>
        </div>
      </div>
    </footer>
  )
}
