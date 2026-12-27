"use client"

import { Tabs } from "radix-ui"

import { Device } from "@/components/device"
import { TabRow } from "@/components/tab-row"
import { screens } from "@/lib/images"

const shops = [
  {
    label: "Boutique",
    screen: screens.tillBoutique,
    text: "Sizes and colours as options on one product, with barcode labels you print yourself.",
  },
  {
    label: "Mini market",
    screen: screens.tillMarket,
    text: "Scan, pay, next. Low items show up on a reordering list before the shelf is empty.",
  },
  {
    label: "Pet shop",
    screen: screens.tillPet,
    text: "Food, toys and grooming on one bill, with grooming slots in the same bookings page.",
  },
  {
    label: "Workshop",
    screen: screens.tillWorkshop,
    text: "Parts and labour together, and customer credit for the regulars who pay at month end.",
  },
  {
    label: "Salon",
    screen: screens.tillSalon,
    text: "Put a name on every service, so the commission is already counted when the month closes.",
  },
  {
    label: "Homeware",
    screen: screens.tillHomeware,
    text: "Photos on every tile, so new staff can sell from the first day.",
  },
  {
    label: "Restaurant",
    screen: screens.tillFood,
    text: "Tables, add-ons and remarks on the bill, and dishes marked sold out.",
  },
]

export function ShopTabs() {
  return (
    <Tabs.Root defaultValue={shops[0].label}>
      <TabRow label="Choose a type of shop">
        {shops.map((shop) => (
          <Tabs.Trigger key={shop.label} value={shop.label}>
            {shop.label}
          </Tabs.Trigger>
        ))}
      </TabRow>
      {shops.map((shop) => (
        <Tabs.Content key={shop.label} value={shop.label}>
          <div className="stage stage-plain">
            <Device
              kind="tablet"
              screen={shop.screen}
              alt={`The Astana POS till set up for a ${shop.label.toLowerCase()}`}
              sizes="(max-width: 700px) 130vw, 1060px"
            />
          </div>
          <div className="cap">
            <p>{shop.text}</p>
          </div>
        </Tabs.Content>
      ))}
    </Tabs.Root>
  )
}
