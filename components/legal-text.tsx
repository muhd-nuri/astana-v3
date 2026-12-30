import { readFileSync } from "node:fs"
import { join } from "node:path"

import Link from "next/link"
import { Fragment, type ReactNode } from "react"

import { company } from "@/lib/links"

/** One date for the site and app.astanabiz.com. Change both together. */
export const legalDate = { en: "30 December 2026", ms: "30 Disember 2026" }

/** Bold and links, with straight quotes turned into curly ones. */
function inline(text: string): ReactNode[] {
  return text
    .split(/(\*\*.+?\*\*|\[.+?\]\(.+?\)|support@astanabiz\.com)/)
    .map((part, i) => {
      const link = part.match(/^\[(.+?)\]\((.+?)\)$/)
      if (link)
        return (
          <Link key={i} href={link[2]}>
            {link[1]}
          </Link>
        )
      if (part.startsWith("**"))
        return <strong key={i}>{curly(part.slice(2, -2))}</strong>
      if (part === company.email)
        return (
          <a key={i} href={`mailto:${part}`}>
            {part}
          </a>
        )
      return <Fragment key={i}>{curly(part)}</Fragment>
    })
}

function curly(text: string) {
  return text
    .replace(/(^|[\s(])"/g, "$1“")
    .replace(/"/g, "”")
    .replace(/'/g, "’")
}

function Contact({ labels }: { labels: string }) {
  const [email, phone] = labels.split("|")
  return (
    <address>
      <strong>{company.name}</strong>
      <br />
      {company.address.join(", ")}
      <br />
      {email}: <a href={`mailto:${company.email}`}>{company.email}</a>
      <br />
      {phone}:{" "}
      <a href={`tel:${company.phone.replace(/\s/g, "")}`}>{company.phone}</a>
      <br />
      WhatsApp: {company.whatsapp}
    </address>
  )
}

function block(text: string, key: number): ReactNode {
  const lines = text.split("\n")
  if (text.startsWith("@contact "))
    return <Contact key={key} labels={text.slice(9)} />
  if (text.startsWith("- "))
    return (
      <ul key={key}>
        {lines.map((line) => (
          <li key={line}>{inline(line.slice(2))}</li>
        ))}
      </ul>
    )
  if (text.startsWith("| ")) {
    const [head, , ...rows] = lines.map((line) =>
      line.slice(2, -2).split(" | ")
    )
    return (
      <table key={key}>
        <thead>
          <tr>
            {head.map((cell) => (
              <th key={cell} scope="col">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, ...cells]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              {cells.map((cell, i) => (
                <td key={i}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    )
  }
  return <p key={key}>{inline(text)}</p>
}

/** Renders content/legal/<file>.md, the wording Astana approved on 30 Dec 2026. */
export function LegalText({
  file,
  heading: Heading = "h2",
}: {
  file: "terms" | "privacy" | "privacy-ms"
  heading?: "h2" | "h3"
}) {
  const [intro, ...sections] = readFileSync(
    join(process.cwd(), "content/legal", `${file}.md`),
    "utf8"
  )
    .trim()
    .split(/\n\n?(?=## )/)
  return (
    <>
      {intro.split("\n\n").map(block)}
      {sections.map((section) => {
        const [title, ...blocks] = section.split("\n\n")
        return (
          <section key={title}>
            <Heading>{curly(title.slice(3))}</Heading>
            {blocks.map(block)}
          </section>
        )
      })}
    </>
  )
}
