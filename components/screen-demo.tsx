"use client"

import { useEffect, useRef, useState } from "react"
import Image, { type StaticImageData } from "next/image"

import { Icon } from "@/components/icon"
import { cn } from "@/lib/utils"

export type DemoStep = {
  screen: StaticImageData
  alt: string
  /** Where the cursor taps, as fractions of the screen. Without it the demo rests, then starts over. */
  tap?: [x: number, y: number]
  /** Which part to show on a phone while resting, as a fraction from the left. */
  look?: number
  /** How long to look at this screen before the cursor moves, in milliseconds. */
  hold?: number
}

const moveTime = 950
const tapTime = 380

/**
 * Product screens that a round cursor taps through, over a blurred photo.
 * "single" swaps one large screen; "row" lays phone screens side by side.
 * It plays only while it is on screen, and never by itself for people who ask for less motion.
 */
export function ScreenDemo({
  steps,
  photo,
  layout = "single",
}: {
  steps: DemoStep[]
  photo: StaticImageData
  layout?: "single" | "row"
}) {
  const stage = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(0)
  const [phase, setPhase] = useState<"rest" | "move" | "tap">("rest")
  const [playing, setPlaying] = useState(true)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = stage.current
    if (!element) return
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.35 }
    )
    observer.observe(element)
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)")
    const follow = () => setPlaying(!calm.matches)
    follow()
    calm.addEventListener("change", follow)
    return () => {
      observer.disconnect()
      calm.removeEventListener("change", follow)
    }
  }, [])

  const current = steps[step]
  useEffect(() => {
    if (!playing || !visible) return
    const next = () => {
      setStep((step + 1) % steps.length)
      setPhase("rest")
    }
    const [wait, then] =
      phase === "rest"
        ? current.tap
          ? [current.hold ?? 1100, () => setPhase("move")]
          : [current.hold ?? 3200, next]
        : phase === "move"
          ? [moveTime, () => setPhase("tap")]
          : [tapTime, next]
    const timer = setTimeout(then, wait)
    return () => clearTimeout(timer)
  }, [current, phase, playing, step, steps.length, visible])

  // While a new screen is being read, the cursor stays where it last tapped.
  const from = phase === "rest" && step > 0 ? step - 1 : step
  const [x, y] = steps[from].tap ??
    steps[Math.max(from - 1, 0)].tap ?? [0.5, 0.5]
  const cursorStep = steps[from].tap ? from : Math.max(from - 1, 0)

  const cursor = (
    <span
      aria-hidden="true"
      className={cn("demo-cursor", phase === "tap" && "is-tapping")}
    />
  )
  const variables = {
    "--x": x,
    "--y": y,
    "--at": cursorStep,
    "--on": step,
    "--focus": phase === "rest" ? (current.look ?? 0.5) : x,
    "--count": steps.length,
  } as React.CSSProperties

  return (
    <div className="stage demo" ref={stage}>
      <Image className="bg" src={photo} alt="" sizes="640px" />
      <div className="shade" />
      {layout === "single" ? (
        <div
          className="demo-screen"
          style={{
            ...variables,
            ["--ratio" as string]:
              steps[0].screen.width / steps[0].screen.height,
          }}
        >
          <div className="demo-pan">
            {steps.map((item, index) => (
              <Image
                key={item.screen.src}
                className={cn(index === step && "is-on")}
                src={item.screen}
                alt={index === step ? item.alt : ""}
                sizes="(max-width: 700px) 720px, 1060px"
              />
            ))}
            {cursor}
          </div>
        </div>
      ) : (
        <div className="demo-row" style={variables}>
          {steps.map((item, index) => (
            <Image
              key={item.screen.src}
              className={cn(index === step && "is-on")}
              src={item.screen}
              alt={item.alt}
              sizes="290px"
            />
          ))}
          {cursor}
        </div>
      )}
      <button
        type="button"
        className="demo-toggle"
        aria-label={playing ? "Pause the demo" : "Play the demo"}
        onClick={() => setPlaying(!playing)}
      >
        <Icon name={playing ? "pause" : "play"} size={18} weight={2.4} />
      </button>
    </div>
  )
}
