import { SITE } from "@/lib/content";
import type { LegalPage } from "@/lib/content";

/** Nap Goblin: the iPhone party game by Do Less Studios. One source for the app page, its privacy policy and its support page. */

export const NAP_GOBLIN = {
  name: "Nap Goblin",
  description:
    "Nap Goblin is a pass-the-phone party game for iPhone. A goblin is asleep on your phone. Do the task, pass him on, and do not wake him.",
  updated: "25 December 2026",
  // Filled in once the app is live on the App Store. While empty, the page shows "coming soon" instead of a button.
  appStoreUrl: process.env.NEXT_PUBLIC_NAP_GOBLIN_APP_STORE_URL || "",
};

export const NAP_GOBLIN_STEPS = [
  { n: "01", title: "Lay the phone on your palm", body: "Flat, on one open hand. The goblin settles down and starts to snore." },
  { n: "02", title: "Do the task", body: "Name five fruits. Whisper a tongue twister. Do your best evil laugh, quietly. The clock is running." },
  { n: "03", title: "Pass him on", body: "Hand him to the next player without a wobble. Wake him and you lose a pillow. The last player with a pillow wins." },
];

export const NAP_GOBLIN_FEATURES = [
  { title: "He feels every wobble", body: "The game reads the phone's motion sensor, so there is no hiding a shaky hand. He sleeps more lightly after every pass." },
  { title: "One phone, 2 to 8 players", body: "No controllers, no accounts and nothing for anyone else to download. It works offline." },
  { title: "360 tasks", body: "40 tasks are free. One purchase adds 320 more in seven packs. There is no subscription and there are no ads." },
];

type Doc = Pick<LegalPage, "title" | "heavy" | "light" | "intro" | "updated" | "sections">;

export const NAP_GOBLIN_PRIVACY: Doc = {
  title: "Nap Goblin Privacy Policy",
  heavy: "Privacy",
  light: "for Nap Goblin.",
  intro: `How the Nap Goblin iPhone game handles your information. In short: ${SITE.name} does not collect any.`,
  updated: NAP_GOBLIN.updated,
  sections: [
    {
      heading: "The short version",
      body: [
        "Nap Goblin has no accounts, no ads, no analytics and no tracking. The game runs on your phone, and we do not run a server that receives anything from it.",
        "We do not collect, sell or share personal information.",
      ],
    },
    {
      heading: "Motion sensor",
      body: [
        "The game reads the phone's motion sensor to feel when the phone wobbles. That is the game. The readings are used at that moment and are never saved or sent anywhere.",
        "If iOS asks for your permission first, you can change your answer at any time in the iPhone's Settings app.",
      ],
    },
    {
      heading: "What stays on your phone",
      body: [
        "Player names, your game settings, which tasks you have already seen and whether the packs are unlocked are saved on your phone, so the game remembers them. We never see them.",
        "Deleting the app deletes them.",
      ],
    },
    {
      heading: "Buying the task packs",
      body: [
        "Apple handles the payment. We never receive your card details, your name or your Apple Account email. The app asks Apple only whether the packs are unlocked.",
        "Apple's own privacy policy covers what Apple does with your purchase.",
      ],
    },
    {
      heading: "Children",
      body: ["Nap Goblin is suitable for a family game night. It does not collect information from anyone, including children."],
    },
    {
      heading: "Changes to this policy",
      body: ["If the game ever starts handling information differently, we will update this page and the date at the top before the change ships."],
    },
    {
      heading: "Contact",
      body: [`Questions about this policy can go to ${SITE.email}. ${SITE.name} makes the game and is responsible for it.`],
    },
  ],
};

export const NAP_GOBLIN_SUPPORT: Doc = {
  title: "Nap Goblin Support",
  heavy: "Support",
  light: "for Nap Goblin.",
  intro: `Help with the Nap Goblin iPhone game. If your answer is not here, email ${SITE.email} and a person will reply.`,
  updated: NAP_GOBLIN.updated,
  sections: [
    {
      heading: "Contact us",
      body: [
        `Email ${SITE.email}. Tell us your iPhone model, your iOS version and what happened. A screenshot helps. We reply within two working days.`,
      ],
    },
    {
      heading: "He wakes up too easily, or never",
      body: [
        "On the players screen, change How deeply does he sleep? A thick case can make the phone harder to balance, so try it without one.",
        "Lay the phone flat on an open palm. If it is on a table, the game notices and asks you to pick it up.",
      ],
    },
    {
      heading: "The game does not feel any movement",
      body: [
        "The game needs the motion sensor. Close the game fully and open it again. If you see a Motion switch for Nap Goblin in the iPhone's Settings app, make sure it is on.",
      ],
    },
    {
      heading: "I cannot hear him",
      body: [
        "Check the volume, then check that Sound is on in the game's settings. He stays quiet when your iPhone is set to silent, unless you turn on Play sound on silent.",
      ],
    },
    {
      heading: "I paid but the packs are locked",
      body: [
        "Open the game's settings and tap Restore an earlier purchase. Use the same Apple Account that you bought the packs with. Restoring is free and also works on a new iPhone.",
        "If a purchase needs approval from a parent or guardian, the packs unlock after they approve it.",
      ],
    },
    {
      heading: "Refunds",
      body: ["Apple handles payments and refunds. Go to reportaproblem.apple.com, sign in and choose Nap Goblin."],
    },
    {
      heading: "Play it safely",
      body: ["Play over a sofa, a bed or a rug. Hand the phone over, never throw it."],
    },
  ],
};
