# astanabiz.com

The Astana POS website. Next.js, React and Tailwind, with no database.

```bash
bun install
bun run dev     # http://localhost:3000
bun run build
```

## Launch settings

Copy `.env.local.example` to `.env.local`.

- `NEXT_PUBLIC_APP_URL`: leave empty until the new back office is live. While it is empty, "Start free" and the plan buttons open WhatsApp and "Log in" opens the old Hub. Set it to `https://app.astanabiz.com` and rebuild, and they all switch.
- `NEXT_PUBLIC_APP_STORE_URL`, `NEXT_PUBLIC_GOOGLE_PLAY_URL`: the till app's store pages. Leave empty until each app is live; the links stay hidden. Setting the App Store one also changes the "no iPhone or iPad app yet" lines. Rebuild after a change.
- `NEXT_PUBLIC_SITE_URL`: used for the sitemap, canonical links and the picture shown when a link is shared. On any address other than `https://astanabiz.com` the site tells search engines not to list it, so a test site stays out of Google.

## Where things are

| To change | Edit |
|---|---|
| Phone, email, address, WhatsApp, outside links | `lib/links.ts` |
| Prices, plan points, the comparison table | `lib/plans.ts` |
| Any picture or screenshot | swap the file in `public/images`, same name |
| The six homepage tabs | `components/product-tabs.tsx` |
| The tills on Industries | `components/shop-tabs.tsx` |
| Colours, type, spacing | `app/globals.css` |
| The blog | written in Soro; the embed is in `components/soro-blog.tsx` |

Device frames: @bookklik/device-mockup-studio (MIT, licence in `public/images/frames`).
