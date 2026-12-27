"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Dialog, Popover } from "radix-ui"

import { Cta } from "@/components/cta"
import { Icon, type IconName } from "@/components/icon"
import { brand, photos, screens } from "@/lib/images"
import { logIn, mcbiz, signUp, town } from "@/lib/links"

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

function MobileMenu() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="mob" aria-label="Open menu">
        <Icon name="menu" size={24} weight={2} />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="sheet-shade" />
        <Dialog.Content className="sheet" aria-describedby={undefined}>
          <div className="sheet-top">
            <Dialog.Title>Menu</Dialog.Title>
            <Dialog.Close aria-label="Close menu">
              <Icon name="close" size={24} weight={2} />
            </Dialog.Close>
          </div>
          <nav aria-label="Main">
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
            <a href={logIn}>Log in</a>
          </nav>
          <ul className="sheet-soon">
            {soon.map((item) => (
              <li key={item.label}>
                {item.label} <em className="soon">Coming soon</em>
              </li>
            ))}
          </ul>
          <Cta href={signUp()}>Start free</Cta>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export function SiteHeader() {
  return (
    <header className="nav">
      <div className="wrap navin">
        <Link className="logo" href="/" aria-label="Astana POS, home">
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
          <a className="login" href={logIn}>
            Log in
          </a>
          <Cta href={signUp()} look="small">
            Start free
          </Cta>
          <MobileMenu />
        </div>
      </div>
    </header>
  )
}
