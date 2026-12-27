"use client"

import { useEffect, useRef } from "react"

/** How far in from the edge the glass bends what is behind it, in pixels. */
const bezel = 26

/**
 * Draws the map that bends the page behind a rounded bar, like the rim of a lens.
 * Red moves a point sideways and green moves it up or down; mid grey leaves it alone.
 */
function lensMap(width: number, height: number) {
  const canvas = document.createElement("canvas")
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext("2d")
  if (!context) return ""
  const image = context.createImageData(width, height)
  const radius = Math.min(height / 2, 36)
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const fromX = x + 0.5 - width / 2
      const fromY = y + 0.5 - height / 2
      const cornerX = Math.max(Math.abs(fromX) - (width / 2 - radius), 0)
      const cornerY = Math.max(Math.abs(fromY) - (height / 2 - radius), 0)
      const reach = Math.hypot(cornerX, cornerY)
      const rim = Math.min(Math.max(1 - (radius - reach) / bezel, 0), 1)
      const bend = 1 - Math.sqrt(1 - rim * rim)
      const at = (y * width + x) * 4
      const push = reach ? (bend * 127) / reach : 0
      image.data[at] = 128 - Math.sign(fromX) * cornerX * push
      image.data[at + 1] = 128 - Math.sign(fromY) * cornerY * push
      image.data[at + 2] = 128
      image.data[at + 3] = 255
    }
  }
  context.putImageData(image, 0, 0)
  return canvas.toDataURL()
}

/**
 * The glass behind the header. Browsers built on Chromium bend the page at the rim;
 * the others can't do that yet and show the same glass with a plain blur.
 */
export function LiquidGlass() {
  const glass = useRef<HTMLSpanElement>(null)
  const map = useRef<SVGFEImageElement>(null)

  useEffect(() => {
    const element = glass.current
    const image = map.current
    if (!element || !image || !("userAgentData" in navigator)) return
    let drawn = ""
    const observer = new ResizeObserver(() => {
      if (element.closest("[data-open]")) return
      const width = Math.round(element.offsetWidth)
      const height = Math.round(element.offsetHeight)
      // Taller than a bar means the menu is still folding away.
      if (!width || height > 80 || drawn === `${width}x${height}`) return
      drawn = `${width}x${height}`
      image.setAttribute("href", lensMap(width, height))
      image.setAttribute("width", String(width))
      image.setAttribute("height", String(height))
      element.dataset.lens = ""
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <span className="glass" aria-hidden="true" ref={glass} />
      <svg className="glass-filter" aria-hidden="true" width="0" height="0">
        <filter
          id="lens"
          colorInterpolationFilters="sRGB"
          x="0"
          y="0"
          width="100%"
          height="100%"
        >
          <feImage ref={map} x="0" y="0" result="map" />
          <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="soft" />
          <feDisplacementMap
            in="soft"
            in2="map"
            scale="64"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
    </>
  )
}
