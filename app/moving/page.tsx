import type { Metadata } from "next"

import { EndCta, Faq, PageHero } from "@/components/blocks"
import { Cta } from "@/components/cta"
import { Device } from "@/components/device"
import { Pair } from "@/components/pair"
import { photos, screens } from "@/lib/images"
import { appIsLive, appStore, oldHub, whatsapp } from "@/lib/links"

export const metadata: Metadata = {
  title: "Moving from MCBIZ POS",
  description:
    "Already an Astana merchant? Your MCBIZ POS log in still works. See what is new in Astana POS and message us when you want to move.",
  alternates: { canonical: "/moving" },
}

const ask = whatsapp(
  "Hi Astana POS! I use MCBIZ POS and would like to ask about moving."
)

export default function MovingPage() {
  return (
    <>
      <PageHero
        title="Already with Astana? Move when it suits you."
        lead="The Astana POS you use today is now called MCBIZ POS, and your log in still works. When you want the new Astana POS, message us and we will help you move."
        photo={photos.openingUp}
        position="70% 50%"
      >
        <Cta href={ask} icon="whatsapp">
          Ask about moving
        </Cta>
        <Cta href={oldHub} look="glass" icon="out">
          MCBIZ POS log in
        </Cta>
      </PageHero>

      <section className="sec">
        <div className="wrap">
          <Pair
            title="What is new"
            text="A new till, a new back office and a free plan."
            points={[
              "New screens for the till and the back office",
              "Three plans, with Lite at RM0",
              "Prices per outlet, however many tills you use",
              appIsLive
                ? "Sign up, pay and change your plan by yourself"
                : "Start on Lite, and move up only if you need to",
            ]}
          >
            <Device
              kind="laptop"
              screen={screens.officeDashboard}
              alt="The new back office dashboard"
              sizes="(max-width: 1000px) 95vw, 700px"
            />
          </Pair>
        </div>
      </section>

      <section className="sec pale">
        <div className="wrap">
          <h2>How it goes</h2>
          <ol className="steps">
            <li>
              <h3>Message us</h3>
              <p>Tell us your shop’s name and what you use today.</p>
            </li>
            <li>
              <h3>Go through it together</h3>
              <p>
                Your products, customers and subscription, and which plan fits.
              </p>
            </li>
            <li>
              <h3>Pick a day to switch</h3>
              <p>Keep selling on MCBIZ POS until Astana POS is ready.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="sec">
        <div className="wrap faq-grid">
          <h2>What merchants ask</h2>
          <Faq
            items={[
              {
                q: "Does my MCBIZ POS log in still work?",
                a: (
                  <>
                    Yes. Use the same <a href={oldHub}>Astana Hub log in</a> as
                    before.
                  </>
                ),
              },
              {
                q: "What about the subscription I already paid for?",
                a: (
                  <>
                    <a href={ask} target="_blank" rel="noopener">
                      Ask us
                    </a>{" "}
                    before you move, and we will tell you what applies to your
                    account.
                  </>
                ),
              },
              {
                q: "Is Astana POS a different app?",
                a: `Yes. Astana POS is a separate app for ${appStore ? "Android, iPad and iPhone" : "Android tablets and phones"}, so MCBIZ POS stays on your device until you are done with it.`,
              },
            ]}
          />
        </div>
      </section>

      <EndCta
        title="Want a look first?"
        text="Start a free Lite account beside MCBIZ POS and try it with a few products."
      />
    </>
  )
}
