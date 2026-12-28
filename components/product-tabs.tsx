"use client"

import { Tabs } from "radix-ui"

import { Icon, type IconName } from "@/components/icon"
import { ScreenDemo, type DemoStep } from "@/components/screen-demo"
import { TabRow } from "@/components/tab-row"
import { photos, screens } from "@/lib/images"

const tabs: {
  label: string
  icon: IconName
  photo: keyof typeof photos
  text: string
  plan: string
  layout?: "row"
  steps: DemoStep[]
}[] = [
  {
    label: "Sell",
    icon: "till",
    photo: "shelves",
    text: "Tap or scan, take the payment, done. It keeps working when the internet doesn’t.",
    plan: "Every plan",
    steps: [
      {
        screen: screens.sell1,
        alt: "The till for a boutique, with one baju kurung on the bill",
        tap: [0.366, 0.403],
      },
      {
        screen: screens.sell2,
        alt: "A scarf is added to the bill",
        tap: [0.078, 0.403],
        look: 0.86,
        hold: 1100,
      },
      {
        screen: screens.sell3,
        alt: "Three items on the bill, RM263.00 to pay",
        tap: [0.861, 0.924],
        look: 0.86,
        hold: 1200,
      },
      {
        screen: screens.sell4,
        alt: "Payment screen with RM270.00 cash received and RM7.00 change",
        tap: [0.637, 0.919],
        look: 0.63,
        hold: 1500,
      },
      {
        screen: screens.sell5,
        alt: "Payment complete, with a choice of receipt or e-invoice",
        tap: [0.5, 0.722],
        hold: 1900,
      },
    ],
  },
  {
    label: "Order by QR",
    icon: "qr",
    photo: "kopitiamTable",
    text: "Customers scan the table, look at the pictures and send the order. No app to install.",
    plan: "Every plan",
    layout: "row",
    steps: [
      {
        screen: screens.qr1,
        alt: "QR menu with a photo of every dish",
        tap: [0.885, 0.283],
      },
      {
        screen: screens.qr2,
        alt: "Nasi lemak ayam with its add-ons",
        tap: [0.656, 0.949],
      },
      {
        screen: screens.qr3,
        alt: "An order of five items, ready to send",
        tap: [0.5, 0.948],
      },
      {
        screen: screens.qr4,
        alt: "The order is sent, with its progress",
      },
    ],
  },
  {
    label: "Booking",
    icon: "calendar",
    photo: "friends",
    text: "Take bookings by table or staff member, with a deposit if you want one.",
    plan: "Standard and Pro",
    steps: [
      {
        screen: screens.officeBookings,
        alt: "The day’s bookings on a calendar, table by table",
        tap: [0.604, 0.82],
        look: 0.6,
        hold: 2400,
      },
      {
        screen: screens.tillBookingsDay,
        alt: "The same bookings on the till, with one customer already arrived",
        tap: [0.402, 0.594],
        look: 0.4,
        hold: 2600,
      },
    ],
  },
  {
    label: "Inventory",
    icon: "box",
    photo: "stockroom",
    text: "Prices, photos, inventory and suppliers in one list. Change it once for every till.",
    plan: "Suppliers from Standard",
    steps: [
      {
        screen: screens.officeProducts,
        alt: "Product list with photos, prices and outlets",
        tap: [0.305, 0.36],
        hold: 1700,
      },
      {
        screen: screens.officeProductEdit,
        alt: "One product open, with its photo, name and price details",
        tap: [0.217, 0.1],
        hold: 2600,
      },
    ],
  },
  {
    label: "Staff",
    icon: "people",
    photo: "morningShift",
    text: "Hours, overtime and rosters fill themselves in as people clock in.",
    plan: "Standard and Pro",
    steps: [
      {
        screen: screens.officeTimesheets,
        alt: "Weekly timesheet for five staff",
        tap: [0.835, 0.128],
        hold: 2200,
      },
      {
        screen: screens.officeRosters,
        alt: "The week’s roster, shift by shift",
        tap: [0.069, 0.46],
        hold: 2600,
      },
    ],
  },
  {
    label: "Customers",
    icon: "star",
    photo: "bakery",
    text: "Know your regulars, what they like and when they were last in.",
    plan: "Every plan. Points with Pro",
    steps: [
      {
        screen: screens.officeCustomers,
        alt: "Customer list with visits, spending and tiers",
        tap: [0.286, 0.88],
        hold: 2000,
      },
      {
        screen: screens.officeCustomerProfile,
        alt: "One customer’s visits, receipts and credit",
        tap: [0.236, 0.1],
        hold: 2800,
      },
    ],
  },
  {
    label: "Reports",
    icon: "chart",
    photo: "desk",
    text: "Open one page and know how the month is going, outlet by outlet.",
    plan: "Every plan",
    steps: [
      {
        screen: screens.officeDailySales,
        alt: "Sales for the last 30 days, day by day",
        tap: [0.845, 0.216],
        hold: 2200,
      },
      {
        screen: screens.officeHourlySales,
        alt: "The same sales, hour by hour",
        tap: [0.856, 0.216],
        hold: 2600,
      },
    ],
  },
]

export function ProductTabs() {
  return (
    <Tabs.Root defaultValue="Sell">
      <TabRow label="Choose a part of Astana POS">
        {tabs.map((tab) => (
          <Tabs.Trigger key={tab.label} value={tab.label}>
            <Icon name={tab.icon} />
            {tab.label}
          </Tabs.Trigger>
        ))}
      </TabRow>
      {tabs.map((tab) => (
        <Tabs.Content key={tab.label} value={tab.label}>
          <ScreenDemo
            steps={tab.steps}
            photo={photos[tab.photo]}
            layout={tab.layout}
          />
          <div className="cap">
            <p>{tab.text}</p>
            <small>{tab.plan}</small>
          </div>
        </Tabs.Content>
      ))}
    </Tabs.Root>
  )
}
