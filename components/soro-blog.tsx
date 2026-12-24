"use client"

import { useEffect } from "react"

import { soroBlog } from "@/lib/links"

/**
 * The blog is written and hosted in Soro; its script fills #soro-blog.
 * It is added on every visit, not once for the whole site, so the posts also
 * appear when someone arrives from another page of the site.
 */
export function SoroBlog() {
  useEffect(() => {
    const script = document.createElement("script")
    script.src = soroBlog
    script.async = true
    document.body.appendChild(script)
    return () => script.remove()
  }, [])

  return (
    <div id="soro-blog">
      <noscript>Please turn on JavaScript to read the blog.</noscript>
    </div>
  )
}
