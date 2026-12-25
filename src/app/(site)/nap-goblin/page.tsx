import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/content";
import { NAP_GOBLIN, NAP_GOBLIN_FEATURES, NAP_GOBLIN_STEPS } from "@/lib/napgoblin";
import { PageHero } from "@/components/sections/PageHero";
import { Eyebrow, Reveal } from "@/components/ui/motion";

export const metadata: Metadata = {
  title: NAP_GOBLIN.name,
  description: NAP_GOBLIN.description,
  alternates: { canonical: "/nap-goblin" },
};

const SHOTS = [
  { src: "/work/napgoblin-home.webp", alt: "Nap Goblin home screen with the goblin asleep under a patchwork quilt" },
  { src: "/work/napgoblin-task.webp", alt: "A player's turn, with a task to do before the time runs out" },
  { src: "/work/napgoblin-stirring.webp", alt: "The goblin opening one eye because the phone wobbled" },
  { src: "/work/napgoblin-awake.webp", alt: "The goblin awake and screaming, and a player losing a pillow" },
];

export default function NapGoblinPage() {
  return (
    <>
      <PageHero
        eyebrow="iPhone game"
        heavy="Nap Goblin."
        light="Do not wake him."
        intro={
          <>
            <p className="max-w-[52ch]">
              There is a goblin asleep on your phone. Do the task, pass him on, and hold him still. A party game for 2 to 8 players and one iPhone.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {NAP_GOBLIN.appStoreUrl ? (
                <a
                  href={NAP_GOBLIN.appStoreUrl}
                  className="inline-flex h-12 items-center rounded-full bg-accent px-7 font-semibold text-ink transition-transform hover:scale-[1.03]"
                >
                  Download on the App Store
                </a>
              ) : (
                <span className="chip">Coming soon to the App Store</span>
              )}
              <Link href="/nap-goblin/support" className="font-mono text-sm text-mist hover:text-paper">
                Support →
              </Link>
            </div>
          </>
        }
        aside={
          <Image src="/work/napgoblin-icon.png" alt="Nap Goblin app icon" width={160} height={160} className="h-32 w-32 rounded-[28px] border border-line sm:h-40 sm:w-40" priority />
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

      <section className="border-t border-line py-24 sm:py-36" aria-label="How to play">
        <div className="wrap">
          <Eyebrow index="02">How to play</Eyebrow>
          <ol className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {NAP_GOBLIN_STEPS.map((s) => (
              <li key={s.n} className="flex flex-col gap-3 rounded-[28px] border border-line p-6 sm:p-8">
                <span className="font-mono text-sm text-accent">{s.n}</span>
                <h2 className="display text-2xl font-semibold tracking-[-0.02em]">{s.title}</h2>
                <p className="text-lg leading-relaxed text-paper/75">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-line py-24 sm:py-36" aria-label="Good to know">
        <div className="wrap">
          <Eyebrow index="03">Good to know</Eyebrow>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {NAP_GOBLIN_FEATURES.map((f) => (
              <Reveal key={f.title}>
                <article className="flex h-full flex-col gap-3 rounded-[28px] border border-line bg-ink-2 p-6 sm:p-8">
                  <h2 className="display text-2xl font-semibold tracking-[-0.02em]">{f.title}</h2>
                  <p className="text-lg leading-relaxed text-paper/75">{f.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <ul className="mt-16 flex flex-col gap-3 font-mono text-sm">
            <li>
              <Link href="/nap-goblin/privacy" className="text-mist hover:text-paper">
                <span className="text-accent">→</span> Privacy policy
              </Link>
            </li>
            <li>
              <Link href="/nap-goblin/support" className="text-mist hover:text-paper">
                <span className="text-accent">→</span> Support
              </Link>
            </li>
            <li>
              <a href={`mailto:${SITE.email}?subject=Nap%20Goblin`} className="text-mist hover:text-paper">
                <span className="text-accent">→</span> {SITE.email}
              </a>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
