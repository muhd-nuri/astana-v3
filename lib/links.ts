/**
 * Every outside address the site uses.
 *
 * The new back office (app.astanabiz.com) is not live yet. Until
 * NEXT_PUBLIC_APP_URL is set, "Start free" and the plan buttons open WhatsApp
 * and "Log in" opens Astana Hub, the back office of MCBIZ POS (the previous Astana POS). Set it to https://app.astanabiz.com
 * on launch day and every button switches over; no code change is needed.
 */
const APP_URL = (process.env.NEXT_PUBLIC_APP_URL ?? "").replace(/\/$/, "")
const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "601159918214"

export type Plan = "lite" | "standard" | "pro"
export type Term = "month" | "year"

export const appIsLive = APP_URL !== ""

export function whatsapp(
  message = "Hi Astana POS! I would like to know more."
): string {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`
}

export function signUp(plan: Plan = "lite", term: Term = "month"): string {
  if (appIsLive) {
    return plan === "lite"
      ? `${APP_URL}/signup`
      : `${APP_URL}/signup?plan=${plan}&term=${term}`
  }
  if (plan === "lite") {
    return whatsapp(
      "Hi Astana POS! I would like to start with the free Lite plan."
    )
  }
  const name = plan === "standard" ? "Standard" : "Pro"
  const billed = term === "year" ? "yearly" : "monthly"
  return whatsapp(
    `Hi Astana POS! I would like to start with the ${name} plan, paid ${billed}.`
  )
}

export const oldHub = "https://hub.astanabiz.com/"
export const logIn = appIsLive ? `${APP_URL}/login` : oldHub

export const mcbiz = "https://mcbiz.astanabiz.com/"
export const town = "https://town.astanabiz.com/"
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://astanabiz.com"

/** On any other address (a test site) search engines are asked to stay away. */
export const isLiveSite = siteUrl === "https://astanabiz.com"
export const soroBlog =
  "https://app.trysoro.com/api/embed/dccafc0a-6c4a-4847-b54e-82e36f95e6a0"

export const company = {
  name: "Astana Solutions (M) Sdn Bhd",
  registration: "202001004296 / 1360616-V",
  phone: "+603 3396 5656",
  whatsapp: "+60 11-5991 8214",
  email: "support@astanabiz.com",
  address: [
    "No 19A Jalan Astana Alam E13/E",
    "Bandar Puncak Alam",
    "42300 Selangor",
  ],
  hours: "Monday to Friday, 9am to 6pm",
}

export const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  [...company.address].join(", ")
)}`
