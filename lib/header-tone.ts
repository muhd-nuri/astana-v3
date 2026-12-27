import { useEffect, type RefObject } from "react"

/** Sections dark enough that the header needs white words over them. */
const dark = ".phero:not(.phero-plain), .say, .night, .end, .foot"

/** Turns the header's words dark or white to suit the section it is floating over. */
export function useHeaderTone(
  header: RefObject<HTMLElement | null>,
  pathname: string
) {
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const element = header.current
      const bar = element?.querySelector(".nav-row")
      if (!element || !bar) return
      const { top, height } = bar.getBoundingClientRect()
      const middle = top + height / 2
      const overDark = [...document.querySelectorAll(dark)].some((section) => {
        const box = section.getBoundingClientRect()
        return box.top <= middle && box.bottom > middle
      })
      element.dataset.tone = overDark ? "dark" : "light"
    }
    const queue = () => {
      frame ||= requestAnimationFrame(update)
    }
    queue()
    const resized = new ResizeObserver(queue)
    resized.observe(document.body)
    window.addEventListener("scroll", queue, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      resized.disconnect()
      window.removeEventListener("scroll", queue)
    }
  }, [header, pathname])
}
