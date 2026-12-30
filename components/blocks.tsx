import Image, { type StaticImageData } from "next/image"

import { Cta } from "@/components/cta"
import { Icon } from "@/components/icon"
import { photos } from "@/lib/images"
import { StoreLinks } from "@/components/store-links"
import { appStore, signUp, whatsapp } from "@/lib/links"

/** The top of every page except the homepage. Without a photo it is plain dark. */
export function PageHero({
  title,
  lead,
  photo,
  position,
  children,
}: {
  title: string
  lead?: string
  photo?: StaticImageData
  position?: string
  children?: React.ReactNode
}) {
  return (
    <section className={photo ? "phero" : "phero phero-plain"}>
      {photo && (
        <>
          <Image
            className="bg"
            src={photo}
            alt=""
            sizes="100vw"
            style={{ objectPosition: position }}
            preload
          />
          <div className="shade" />
        </>
      )}
      <div className="wrap">
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children && <div className="btns">{children}</div>}
      </div>
    </section>
  )
}

export function EndCta({
  title = "Ready when you are.",
  text = `Create an account, add what you sell, and open the till on an Android ${appStore ? "device, iPad or iPhone" : "tablet or phone"}.`,
  photo = photos.street,
}: {
  title?: string
  text?: string
  photo?: StaticImageData
}) {
  return (
    <section className="end">
      <Image className="bg" src={photo} alt="" sizes="100vw" />
      <div className="shade" />
      <div className="wrap">
        <h2>{title}</h2>
        <p className="lead">{text}</p>
        <div className="btns">
          <Cta href={signUp()}>Start free</Cta>
          <Cta href={whatsapp()} look="glass" icon="whatsapp">
            WhatsApp us
          </Cta>
        </div>
        <StoreLinks />
      </div>
    </section>
  )
}

export function Faq({ items }: { items: { q: string; a: React.ReactNode }[] }) {
  return (
    <div className="faq">
      {items.map((item) => (
        <details key={item.q} name="faq">
          <summary>
            {item.q}
            <Icon name="chevron" size={22} />
          </summary>
          <div>{item.a}</div>
        </details>
      ))}
    </div>
  )
}
