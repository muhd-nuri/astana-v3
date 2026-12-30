/**
 * Every outside address the site uses.
 *
 * NEXT_PUBLIC_APP_URL is the new back office, https://app.astanabiz.com. With
 * it, "Start free" and the plan buttons open sign-up, and "Log in" offers
 * Astana POS and MCBIZ POS (the previous Astana POS, on Astana Hub). Without
 * it, the buttons open WhatsApp and "Log in" goes straight to Astana Hub.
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

/**
 * The till app's store pages, set when each app is live. The site shows the
 * links and mentions iPhone and iPad only once the address is there.
 */
export const appStore = process.env.NEXT_PUBLIC_APP_STORE_URL || ""
export const googlePlay = process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL || ""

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
