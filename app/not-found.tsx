import { PageHero } from "@/components/blocks"
import { Cta } from "@/components/cta"
import { photos } from "@/lib/images"
import { whatsapp } from "@/lib/links"

export default function NotFound() {
  return (
    <PageHero
      title="That page isn’t here."
      lead="It may have moved with the new website. The homepage has a way to everything."
      photo={photos.night}
    >
      <Cta href="/">Go to the homepage</Cta>
      <Cta href={whatsapp()} look="glass" icon="whatsapp">
        WhatsApp us
      </Cta>
    </PageHero>
  )
}
