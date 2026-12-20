import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/content";
import { STOCKROOM, STOCKROOM_FEATURES, STOCKROOM_STEPS } from "@/lib/stockroom";
import { PageHero } from "@/components/sections/PageHero";
import { Eyebrow, Reveal } from "@/components/ui/motion";

export const metadata: Metadata = {
  title: STOCKROOM.name,
  description: STOCKROOM.description,
  alternates: { canonical: "/stockroom" },
};

const SHOTS = [
  { src: "/work/stockroom-dashboard.webp", alt: "Stockroom dashboard with revenue chart, orders and low stock" },
  { src: "/work/stockroom-order.webp", alt: "Stockroom order detail with customer, items and totals" },
  { src: "/work/stockroom-products.webp", alt: "Stockroom product list with stock levels" },
  { src: "/work/stockroom-edit.webp", alt: "Stockroom product editor with photos, price and stock" },
];

export default function StockroomPage() {
  return (
    <>
      <PageHero
        eyebrow="iOS app"
        heavy="Stockroom"
        light="for Strapi."
        intro={
          <>
            <p className="max-w-[52ch]">
              Orders, products, customers and content from your iPhone. Connect any Strapi 4 or 5 site with your admin login. No server to set up.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {STOCKROOM.appStoreUrl ? (
                <a
                  href={STOCKROOM.appStoreUrl}
                  className="inline-flex h-12 items-center rounded-full bg-accent px-7 font-semibold text-ink transition-transform hover:scale-[1.03]"
                >
                  Download on the App Store
                </a>
              ) : (
                <span className="chip">Coming soon to the App Store</span>
              )}
              <Link href="/stockroom/support" className="font-mono text-sm text-mist hover:text-paper">
                Support →
              </Link>
            </div>
          </>
        }
        aside={
          <Image src="/work/stockroom-icon.png" alt="Stockroom app icon" width={160} height={160} className="h-32 w-32 rounded-[28px] border border-line sm:h-40 sm:w-40" priority />
        }
      />

      <section className="border-t border-line py-24 sm:py-36" aria-label="Screenshots">
        <div className="wrap">
          <Eyebrow index="01">See it</Eyebrow>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {SHOTS.map((s) => (
              <Reveal key={s.src}>
                <Image
                  src={s.src}
                  alt={s.alt}
                  width={720}
                  height={1565}
                  sizes="(min-width: 1024px) 22vw, 46vw"
                  className="h-auto w-full rounded-[22px] border border-line"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line py-24 sm:py-36" aria-label="What it does">
        <div className="wrap">
          <Eyebrow index="02">What it does</Eyebrow>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {STOCKROOM_FEATURES.map((f) => (
              <Reveal key={f.title}>
                <article className="flex h-full flex-col gap-3 rounded-[28px] border border-line bg-ink-2 p-6 sm:p-8">
                  <h2 className="display text-2xl font-semibold tracking-[-0.02em]">{f.title}</h2>
                  <p className="text-lg leading-relaxed text-paper/75">{f.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line py-24 sm:py-36" aria-label="How it works">
        <div className="wrap">
          <Eyebrow index="03">How it works</Eyebrow>
          <ol className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {STOCKROOM_STEPS.map((s) => (
              <li key={s.n} className="flex flex-col gap-3 rounded-[28px] border border-line p-6 sm:p-8">
                <span className="font-mono text-sm text-accent">{s.n}</span>
                <h3 className="display text-2xl font-semibold tracking-[-0.02em]">{s.title}</h3>
                <p className="text-lg leading-relaxed text-paper/75">{s.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 max-w-[60ch] text-lg leading-relaxed text-paper/75">
            Want to look around first? Tap <strong>Explore the demo store</strong> in the app. It uses sample data and needs no Strapi site.
          </p>
        </div>
      </section>

      <section className="border-t border-line py-24 sm:py-36" aria-label="Privacy and support">
        <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow index="04">Your data</Eyebrow>
            <p className="mt-6 max-w-[56ch] text-xl leading-relaxed text-paper/80">
              Your login is kept in the iOS Keychain on your phone. The app talks only to your own Strapi site. There is no analytics and no tracking.
            </p>
          </div>
          <ul className="flex flex-col gap-3 font-mono text-sm lg:col-span-5">
            <li>
              <Link href="/stockroom/privacy" className="text-mist hover:text-paper">
                <span className="text-accent">→</span> Privacy policy
              </Link>
            </li>
            <li>
              <Link href="/stockroom/support" className="text-mist hover:text-paper">
                <span className="text-accent">→</span> Support
              </Link>
            </li>
            <li>
              <a href={`mailto:${SITE.email}?subject=Stockroom`} className="text-mist hover:text-paper">
                <span className="text-accent">→</span> {SITE.email}
              </a>
            </li>
          </ul>
        </div>
        <div className="wrap mt-16 text-sm text-mist">
          Stockroom is made by {SITE.name} and is not affiliated with Strapi. Strapi is a trademark of its owner.
        </div>
      </section>
    </>
  );
}
