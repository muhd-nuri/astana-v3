import Image, { type StaticImageData } from "next/image"

import { frames } from "@/lib/images"
import { cn } from "@/lib/utils"

const kinds = { tablet: "tab", phone: "phone", laptop: "lap" } as const

/** A product screen inside a tablet, phone or laptop frame. */
export function Device({
  kind,
  screen,
  alt,
  sizes,
  dark,
  preload,
  className,
}: {
  kind: keyof typeof kinds
  screen: StaticImageData
  alt: string
  sizes: string
  dark?: boolean
  preload?: boolean
  className?: string
}) {
  return (
    <div className={cn("dv", kinds[kind], className)}>
      <div className={cn("scr", dark && "scr-dark")}>
        <Image src={screen} alt={alt} sizes={sizes} preload={preload} />
      </div>
      <Image
        className="frm"
        src={frames[kind]}
        alt=""
        sizes={sizes}
        preload={preload}
      />
    </div>
  )
}

/**
 * One part of a screen, enlarged. x, y and width are the part to show, as
 * fractions of the whole picture; ratio is the width of the crop over its height.
 */
export function Crop({
  screen,
  alt,
  x,
  y,
  width,
  ratio,
  sizes,
  className,
}: {
  screen: StaticImageData
  alt: string
  x: number
  y: number
  width: number
  ratio: number
  sizes: string
  className?: string
}) {
  const boxHeight = 1 / ratio
  const imageHeight = screen.height / screen.width / width
  return (
    <div className={cn("crop", className)} style={{ aspectRatio: ratio }}>
      <Image
        src={screen}
        alt={alt}
        sizes={sizes}
        style={{
          width: `${100 / width}%`,
          left: `${(-x / width) * 100}%`,
          top: `${((-y * imageHeight) / boxHeight) * 100}%`,
        }}
      />
    </div>
  )
}
