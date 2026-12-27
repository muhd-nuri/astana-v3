"use client"

import { Tabs } from "radix-ui"

/** A row of tabs. On phones it scrolls sideways and brings the chosen tab to the middle. */
export function TabRow({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  const centre = (row: HTMLElement, tab: HTMLElement | null) => {
    if (!tab || tab === row) return
    row.scrollTo({
      left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2,
      behavior: "smooth",
    })
  }
  return (
    <Tabs.List
      className="tabs"
      aria-label={label}
      onFocus={(event) => centre(event.currentTarget, event.target)}
      onClick={(event) =>
        centre(
          event.currentTarget,
          (event.target as Element).closest<HTMLElement>("[role=tab]")
        )
      }
    >
      {children}
    </Tabs.List>
  )
}
