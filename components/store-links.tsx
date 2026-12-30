import { appStore, googlePlay } from "@/lib/links"

/** Where to get the till app. Shows nothing until a store address is set. */
export function StoreLinks({ className }: { className?: string }) {
  const stores = [
    { name: "App Store", href: appStore },
    { name: "Google Play", href: googlePlay },
  ].filter((store) => store.href)
  if (stores.length === 0) return null
  return (
    <p className={className ? `stores ${className}` : "stores"}>
      <span>Get the till app</span>
      {stores.map((store) => (
        <a key={store.name} href={store.href} target="_blank" rel="noopener">
          {store.name}
        </a>
      ))}
    </p>
  )
}
