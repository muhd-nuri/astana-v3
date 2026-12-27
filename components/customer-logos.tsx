"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

import { customers, type Customer } from "@/lib/customers"

/** Pixels a second while nobody is touching the row. */
const drift = 28

/**
 * One endless row of logos. It drifts by itself, follows a drag or a sideways
 * scroll, and glides on for a moment when it is let go.
 */
function LogoRow({ row, towards }: { row: Customer[]; towards: 1 | -1 }) {
  const box = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = box.current
    const moving = track.current
    if (!element || !moving) return
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)")
    let offset = 0
    let speed = 0
    let last = 0
    let frame = 0
    let hovered = false
    let drag: { id: number; x: number; time: number } | null = null

    const draw = (time: number) => {
      const seconds = Math.min((time - last) / 1000, 0.05)
      last = time
      if (!drag) {
        const rest = hovered || calm.matches ? 0 : drift * towards
        speed += (rest - speed) * Math.min(seconds * 3, 1)
        offset += speed * seconds
      }
      // The list is there twice, so jumping by one list can't be seen.
      const length = moving.scrollWidth / 2
      if (length) offset = ((offset % length) + length) % length
      moving.style.transform = `translate3d(${offset - length}px, 0, 0)`
      frame = requestAnimationFrame(draw)
    }

    const down = (event: PointerEvent) => {
      if (event.button !== 0 || drag) return
      drag = { id: event.pointerId, x: event.clientX, time: event.timeStamp }
      speed = 0
      element.setPointerCapture(event.pointerId)
      element.dataset.dragging = ""
    }
    const move = (event: PointerEvent) => {
      if (drag?.id !== event.pointerId) return
      const distance = event.clientX - drag.x
      const seconds = Math.max((event.timeStamp - drag.time) / 1000, 0.001)
      offset += distance
      speed = speed * 0.6 + (distance / seconds) * 0.4
      drag = { id: drag.id, x: event.clientX, time: event.timeStamp }
    }
    const up = (event: PointerEvent) => {
      if (drag?.id !== event.pointerId) return
      // Held still before letting go: stay there instead of flying off.
      if (event.timeStamp - drag.time > 80) speed = 0
      speed = Math.max(-2400, Math.min(2400, speed))
      drag = null
      delete element.dataset.dragging
    }
    const wheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return
      event.preventDefault()
      offset -= event.deltaX
      speed = 0
    }
    const hover = (event: PointerEvent) => {
      if (event.pointerType === "mouse") hovered = event.type === "pointerenter"
    }

    // Only moves while it can be seen.
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (!entry.isIntersecting) return
      last = performance.now()
      frame = requestAnimationFrame(draw)
    })
    seen.observe(element)
    element.addEventListener("pointerdown", down)
    element.addEventListener("pointermove", move)
    element.addEventListener("pointerup", up)
    element.addEventListener("pointercancel", up)
    element.addEventListener("pointerenter", hover)
    element.addEventListener("pointerleave", hover)
    element.addEventListener("wheel", wheel, { passive: false })
    return () => {
      seen.disconnect()
      cancelAnimationFrame(frame)
      element.removeEventListener("pointerdown", down)
      element.removeEventListener("pointermove", move)
      element.removeEventListener("pointerup", up)
      element.removeEventListener("pointercancel", up)
      element.removeEventListener("pointerenter", hover)
      element.removeEventListener("pointerleave", hover)
      element.removeEventListener("wheel", wheel)
    }
  }, [towards])

  return (
    <div className="logos-row" ref={box}>
      <div className="logos-track" ref={track}>
        {[false, true].map((copy) => (
          <ul key={String(copy)} aria-hidden={copy || undefined}>
            {row.map((customer) => (
              <li key={customer.name}>
                <Image
                  src={customer.logo}
                  alt={copy ? "" : customer.name}
                  style={{ width: customer.width }}
                  draggable={false}
                  unoptimized
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

export function CustomerLogos() {
  return (
    <section className="logos">
      <h2 className="wrap">Some of the businesses we serve</h2>
      <LogoRow row={customers[0]} towards={-1} />
      <LogoRow row={customers[1]} towards={1} />
    </section>
  )
}
