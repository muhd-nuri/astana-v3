import type { Plan } from "@/lib/links"

/** Prices and limits, copied from the product on 23 Dec 2026. Per outlet. */
export const plans: {
  id: Plan
  name: string
  month: number
  year: number
  points: string[]
  cta: string
}[] = [
  {
    id: "lite",
    name: "Lite",
    month: 0,
    year: 0,
    points: [
      "Customer database, tills, staff and outlets without limit",
      "E-invoice and QR ordering",
      "Basic reports, 30 days of history",
      "1 printer, 3 payment types",
    ],
    cta: "Start free",
  },
  {
    id: "standard",
    name: "Standard",
    month: 49,
    year: 490,
    points: [
      "Everything in Lite",
      "Unlimited sales history",
      "Inventory, suppliers and bookings",
      "Pick-up numbers",
      "Timesheets, commission, customer credit",
      "Excel and PDF export",
    ],
    cta: "Choose Standard",
  },
  {
    id: "pro",
    name: "Pro",
    month: 79,
    year: 790,
    points: [
      "Everything in Standard",
      "Loyalty points, tiers and vouchers",
      "Scheduled menus and recipes",
      "Unlimited printers",
      "Manager override and custom roles",
      "Inventory counts",
      "The full report set",
    ],
    cta: "Choose Pro",
  },
]

export type Cell = string | boolean

/** [feature, Lite, Standard, Pro] */
export const comparison: {
  group: string
  rows: [string, Cell, Cell, Cell][]
}[] = [
  {
    group: "Shop",
    rows: [
      ["Outlets", "Multiple", "Multiple", "Multiple"],
      ["Tills", "Unlimited", "Unlimited", "Unlimited"],
      ["Printers", "1", "5", "Unlimited"],
      ["Staff accounts", "Unlimited", "Unlimited", "Unlimited"],
      ["Timesheets and attendance", false, true, true],
      ["All outlets managed in one place", false, true, true],
      ["Payment types", "3", "Unlimited", "Unlimited"],
    ],
  },
  {
    group: "Selling",
    rows: [
      ["Table and QR ordering", true, true, true],
      ["E-invoice", true, true, true],
      ["Split bill", false, true, true],
      ["Pick-up numbers", false, true, true],
      ["Bookings", false, true, true],
      ["Commission", false, true, true],
      ["Price levels", false, true, true],
      ["Customer credit", false, true, true],
      ["Kitchen display", false, true, true],
      ["Customer display", false, true, true],
      ["Scheduled menus", false, false, true],
      ["Manager override", false, false, true],
      ["Price levels on labels", false, false, true],
    ],
  },
  {
    group: "Growth",
    rows: [
      ["Customer database", "Unlimited", "Unlimited", "Unlimited"],
      ["Discounts", true, true, true],
      ["Inventory", false, true, true],
      ["Loyalty points and tiers", false, false, true],
      ["Vouchers", false, false, true],
      ["Custom roles", false, false, true],
    ],
  },
  {
    group: "Reports",
    rows: [
      ["Sales history", "30 days", "Unlimited", "Unlimited"],
      ["Sales, tax and product reports", true, true, true],
      ["Inventory reports", false, true, true],
      ["Staff reports", false, true, true],
      ["Excel and PDF export", false, true, true],
    ],
  },
  {
    group: "Help",
    rows: [
      ["Astana Town, email, community group", true, true, true],
      ["Phone calls", false, true, true],
      ["WhatsApp support", false, false, true],
    ],
  },
]
