"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Popover } from "radix-ui"

import { Cta } from "@/components/cta"
import { Icon, type IconName } from "@/components/icon"
import { LiquidGlass } from "@/components/liquid-glass"
import { brand, photos, screens } from "@/lib/images"
import { useHeaderTone } from "@/lib/header-tone"
import { appIsLive, logIn, mcbiz, oldHub, signUp, town } from "@/lib/links"

const pages = [
  { label: "Features", href: "/features" },
  { label: "Industries", href: "/industries" },
  { label: "Pricing", href: "/pricing" },
  { label: "Partner", href: "/about#partner" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
]

const soon: { label: string; icon: IconName }[] = [
  { label: "Accounting", icon: "calculator" },
  { label: "HRM", icon: "people" },
  { label: "Payroll", icon: "cash" },
]

function Products() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger className="nav-trigger">
        Products <Icon name="chevron" size={16} weight={2.2} />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content className="drop" align="start" sideOffset={18}>
          <div className="drop-cards">
            <Link href="/features" onClick={close}>
              <Image src={screens.tillHomeware} alt="" sizes="230px" />
              <b>Astana POS</b>
              <span>Till, back office, QR ordering</span>
            </Link>
            <a href={mcbiz} target="_blank" rel="noopener">
              <Image src={photos.mcbiz} alt="" sizes="230px" />
              <b>
                MCBIZ hardware <Icon name="out" size={15} weight={2} />
              </b>
              <span>Tills, printers, cash drawers</span>
            </a>
            <a href={town} target="_blank" rel="noopener">
              <Image src={photos.kopitiam} alt="" sizes="230px" />
              <b>
                Astana Town <Icon name="out" size={15} weight={2} />
              </b>
              <span>Help and community</span>
            </a>
          </div>
          <ul className="drop-soon">
            {soon.map((item) => (
              <li key={item.label}>
                <Icon name={item.icon} />
                <b>{item.label}</b>
                <em className="soon">Coming soon</em>
              </li>
            ))}
          </ul>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  )
}

/** Two products, two log ins. Until the new app is live there is only the old one. */
function LogIn() {
  const [open, setOpen] = useState(false)
  if (!appIsLive)
    return (
      <a className="login" href={logIn}>
        Log in
      </a>
    )
  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger className="login nav-trigger">
        Log in <Icon name="chevron" size={16} weight={2.2} />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          className="drop drop-login"
          align="end"
          sideOffset={18}
        >
          <a href={logIn}>
            <b>Astana POS</b>
            <span>The new till and back office</span>
          </a>
          <a href={oldHub}>
            <b>MCBIZ POS</b>
            <span>Previously called Astana POS</span>
          </a>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  )
}

export function SiteHeader() {
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const close = () => setOpen(false)

  useHeaderTone(header, pathname)

  // While the menu is open the page behind it can't scroll or take focus.
  useEffect(() => {
    if (!open) return
    const behind = document.querySelectorAll<HTMLElement>("main, footer")
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      setOpen(false)
      toggle.current?.focus()
    }
    const wide = window.matchMedia("(min-width: 1181px)")
    const onWide = () => setOpen(false)
    behind.forEach((element) => (element.inert = true))
    document.documentElement.classList.add("menu-open")
    document.addEventListener("keydown", onKey)
    wide.addEventListener("change", onWide)
    return () => {
      behind.forEach((element) => (element.inert = false))
      document.documentElement.classList.remove("menu-open")
      document.removeEventListener("keydown", onKey)
      wide.removeEventListener("change", onWide)
    }
  }, [open])

  return (
    <header
      className="nav"
      data-open={open || undefined}
      data-tone="light"
      ref={header}
    >
      <div className="nav-shade" aria-hidden="true" onClick={close} />
      <div className="wrap navin">
        <LiquidGlass />
        <div className="nav-row">
          <Link
            className="logo"
            href="/"
            aria-label="Astana POS, home"
            onClick={close}
          >
            <Image src={brand.astanaPos} alt="" sizes="180px" preload />
            <Image src={brand.astanaPosWhite} alt="" sizes="180px" preload />
          </Link>
          <nav className="links" aria-label="Main">
            <Products />
            {pages.map((page) => (
              <Link key={page.href} href={page.href}>
                {page.label}
              </Link>
            ))}
          </nav>
          <div className="navcta">
            <LogIn />
            <Cta href={signUp()} look="small">
              Start free
            </Cta>
          </div>
          <button
            type="button"
            className="mob"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="menu"
            ref={toggle}
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
        </div>
        {/* The header itself grows into the menu, so there is no second sheet. */}
        <div className="menu" id="menu" inert={!open}>
          <div className="menu-in">
            <nav aria-label="Menu">
              {pages.map((page) => (
                <Link key={page.href} href={page.href} onClick={close}>
                  {page.label}
                </Link>
              ))}
              <a href={mcbiz} target="_blank" rel="noopener">
                MCBIZ hardware <Icon name="out" size={18} />
              </a>
              <a href={town} target="_blank" rel="noopener">
                Astana Town <Icon name="out" size={18} />
              </a>
              <a href={logIn}>{appIsLive ? "Astana POS log in" : "Log in"}</a>
              {appIsLive && <a href={oldHub}>MCBIZ POS log in</a>}
            </nav>
            <ul className="menu-soon">
              {soon.map((item) => (
                <li key={item.label}>
                  {item.label} <em className="soon">Coming soon</em>
                </li>
              ))}
            </ul>
            <Cta href={signUp()}>Start free</Cta>
          </div>
        </div>
      </div>
    </header>
  )
}
