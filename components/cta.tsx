import Link from "next/link"

import { Icon, type IconName } from "@/components/icon"
import { cn } from "@/lib/utils"

type Look = "green" | "glass" | "light" | "small"

/** The pill button with a round icon. Outside links open in a new tab. */
export function Cta({
  href,
  children,
  icon = "arrow",
  look = "green",
  className,
}: {
  href: string
  children: React.ReactNode
  icon?: IconName
  look?: Look
  className?: string
}) {
  const inner = (
    <>
      <span>{children}</span>
      <i>
        <Icon name={icon} size={look === "small" ? 17 : 19} weight={2} />
      </i>
    </>
  )
  const classes = cn("btn", `btn-${look}`, className)
  return href.startsWith("http") ? (
    <a className={classes} href={href} target="_blank" rel="noopener">
      {inner}
    </a>
  ) : (
    <Link className={classes} href={href}>
      {inner}
    </Link>
  )
}
