"use client"

import Image from "next/image"
import { Tabs } from "radix-ui"

import { Device } from "@/components/device"
import { Icon, type IconName } from "@/components/icon"
import { photos, screens } from "@/lib/images"

const wide = "(max-width: 700px) 130vw, 1060px"

const tabs: {
  label: string
  icon: IconName
  photo: keyof typeof photos
  text: string
  plan: string
  screen: React.ReactNode
}[] = [
  {
    label: "Sell",
    icon: "till",
    photo: "homeShop",
    text: "Tap or scan, take the payment, done. It keeps working when the internet doesn’t.",
    plan: "Every plan",
    screen: (
      <Device
        kind="tablet"
        screen={screens.tillHomeware}
        alt="The till for a homeware shop, with a bill of three items"
        sizes={wide}
      />
    ),
  },
  {
    label: "Order by QR",
    icon: "qr",
    photo: "cafe",
    text: "Customers scan the table, look at the pictures and send the order. No app to install.",
    plan: "Every plan",
    screen: (
      <>
        <Device
          kind="phone"
          screen={screens.qrMenu}
          alt="QR menu with a photo of every dish"
          sizes="290px"
        />
        <Device
          kind="phone"
          screen={screens.qrCart}
          alt="An order of four dishes, ready to send"
          sizes="290px"
        />
      </>
    ),
  },
  {
    label: "Stock",
    icon: "box",
    photo: "pottery",
    text: "Prices, photos, stock and suppliers in one list. Change it once for every till.",
    plan: "Suppliers from Standard",
    screen: (
      <Device
        kind="laptop"
        screen={screens.officeProducts}
        alt="Product list with photos, prices and outlets"
        sizes={wide}
      />
    ),
  },
  {
    label: "Staff",
    icon: "people",
    photo: "baristas",
    text: "Hours, overtime and rosters fill themselves in as people clock in.",
    plan: "Standard and Pro",
    screen: (
      <Device
        kind="laptop"
        screen={screens.officeTimesheets}
        alt="Weekly timesheet for five staff"
        sizes={wide}
      />
    ),
  },
  {
    label: "Customers",
    icon: "star",
    photo: "boutique",
    text: "Know your regulars, what they like and when they were last in.",
    plan: "Every plan. Points with Pro",
    screen: (
      <Device
        kind="tablet"
        screen={screens.tillCustomers}
        alt="Customer list beside one customer’s visits and points"
        sizes={wide}
      />
    ),
  },
  {
    label: "Reports",
    icon: "chart",
    photo: "salon",
    text: "Open one page and know how the month is going, outlet by outlet.",
    plan: "Every plan",
    screen: (
      <Device
        kind="laptop"
        screen={screens.officeDailySales}
        alt="Daily sales report for the last 30 days"
        sizes={wide}
      />
    ),
  },
]

export function ProductTabs() {
  return (
    <Tabs.Root defaultValue="Sell">
      <Tabs.List className="tabs" aria-label="Choose a part of Astana POS">
        {tabs.map((tab) => (
          <Tabs.Trigger key={tab.label} value={tab.label}>
            <Icon name={tab.icon} />
            {tab.label}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {tabs.map((tab) => (
        <Tabs.Content key={tab.label} value={tab.label}>
          <div className="stage">
            <Image
              className="bg"
              src={photos[tab.photo]}
              alt=""
              sizes="640px"
            />
            <div className="shade" />
            {tab.screen}
          </div>
          <div className="cap">
            <p>{tab.text}</p>
            <small>{tab.plan}</small>
          </div>
        </Tabs.Content>
      ))}
    </Tabs.Root>
  )
}
