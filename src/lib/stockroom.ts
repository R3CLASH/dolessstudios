import { SITE } from "@/lib/content";
import type { LegalPage } from "@/lib/content";

/** Stockroom: the iOS app by Do Less Studios. One source for the app page, its privacy policy and its support page. */

export const STOCKROOM = {
  name: "Stockroom for Strapi",
  short: "Stockroom",
  tagline: "Run your Strapi site from your pocket.",
  description:
    "Stockroom is a mobile store manager for any Strapi 4 or 5 site: orders, products, customers and content, from your iPhone.",
  updated: "21 December 2026",
  // Filled in once the app is live on the App Store. While empty, the page shows "coming soon" instead of a button.
  appStoreUrl: process.env.NEXT_PUBLIC_STOCKROOM_APP_STORE_URL || "",
};

export const STOCKROOM_FEATURES = [
  {
    title: "Dashboard",
    body: "Revenue charts for today, 7 days, 30 days and 12 months, plus orders, average order value, top sellers and low stock.",
  },
  {
    title: "Orders",
    body: "Search, filter by status and change status in one tap. Call, WhatsApp or email the customer and open the address in Maps.",
  },
  {
    title: "Products",
    body: "Add, edit, duplicate and unpublish products. Take photos with the camera and manage price, sale price, stock and SKU.",
  },
  {
    title: "Customers",
    body: "Customer profiles with their order history and total spent.",
  },
  {
    title: "Any content",
    body: "Edit every collection and single type, with media, relations, components and dynamic zones. Works for blogs, company sites and portfolios, in several languages.",
  },
  {
    title: "Order alerts",
    body: "Push notifications for new, cancelled and completed orders, with the companion Strapi plugin.",
  },
];

export const STOCKROOM_STEPS = [
  { n: "01", title: "Enter your Strapi address", body: "Use the address of your Strapi site, for example cms.yourshop.com." },
  { n: "02", title: "Sign in with your admin login", body: "The same email and password you use for the Strapi admin panel." },
  { n: "03", title: "Stockroom maps your content", body: "It finds your products, orders and customers by itself. Not a shop? You get a fast content editor instead." },
];

type Doc = Pick<LegalPage, "title" | "heavy" | "light" | "intro" | "updated" | "sections">;

export const STOCKROOM_PRIVACY: Doc = {
  title: "Stockroom Privacy Policy",
  heavy: "Privacy",
  light: "for Stockroom.",
  intro: `How the Stockroom iOS app handles your information. In short: ${SITE.name} does not collect it.`,
  updated: STOCKROOM.updated,
  sections: [
    {
      heading: "The short version",
      body: [
        `Stockroom connects your phone to the Strapi website that you enter. ${SITE.name} does not run a server that receives your data, and we do not collect, sell or share your personal information.`,
        "The app has no analytics, no advertising, no tracking and no third-party SDKs that collect data about you.",
      ],
    },
    {
      heading: "What stays on your device",
      body: [
        "Your Strapi address, and the admin email and password you sign in with, are saved in the iOS Keychain on your phone. This lets the app sign you in again when your session expires. You can remove them at any time by removing the store in the app or deleting the app.",
        "Your list of stores and your app settings, such as light or dark mode, are stored on your device.",
      ],
    },
    {
      heading: "What the app sends, and where",
      body: [
        "The app sends requests only to the Strapi site you entered, to sign in and to read and change your orders, products, customers and content. That data is held by your own Strapi site, under your control.",
        "Photos you take or choose for a product are uploaded to your Strapi media library and nowhere else.",
        "The demo store uses sample data built into the app. It makes no network requests.",
      ],
    },
    {
      heading: "Push notifications (optional)",
      body: [
        "Order alerts are off until you turn them on in the app. If you do, your phone creates a push token. The app sends that token to your Strapi site's Stockroom plugin, which uses Expo's push service to deliver the alerts. Notification content is the order alert itself, such as a new order number.",
        "If you never turn alerts on, no push token is created.",
      ],
    },
    {
      heading: "Permissions",
      body: [
        "Camera: used only when you choose to take a product photo.",
        "Photo library: used only when you choose to add an existing photo to a product.",
        "Notifications: used only for order alerts, if you turn them on.",
      ],
    },
    {
      heading: "Children",
      body: ["Stockroom is a business tool and is not directed at children. We do not knowingly collect information from anyone."],
    },
    {
      heading: "Changes to this policy",
      body: ["If the app ever starts handling your information differently, we will update this page and the date at the top before the change ships."],
    },
    {
      heading: "Contact",
      body: [`Questions about this policy can go to ${SITE.email}.`],
    },
  ],
};

export const STOCKROOM_SUPPORT: Doc = {
  title: "Stockroom Support",
  heavy: "Support",
  light: "for Stockroom.",
  intro: `Help with the Stockroom iOS app. If your answer is not here, email ${SITE.email} and a person will reply.`,
  updated: STOCKROOM.updated,
  sections: [
    {
      heading: "Contact us",
      body: [
        `Email ${SITE.email}. Tell us your iPhone model, your iOS version and what you were doing when the problem happened. A screenshot helps. We reply within two working days.`,
      ],
    },
    {
      heading: "Which Strapi sites work?",
      body: [
        "Strapi 4 and Strapi 5 sites that you can sign in to as an admin. Stockroom signs in with your Strapi admin email and password, the same ones you use for the admin panel.",
        "Your site must be reachable over the internet. For a Strapi on your own computer, use its network address, such as http://192.168.1.20:1337, not localhost.",
      ],
    },
    {
      heading: "I cannot sign in",
      body: [
        "Check the address first. Type it without extra paths, for example cms.yourshop.com. Then confirm that the same email and password work in your browser at your-site/admin.",
        "If your site sits behind a firewall, a password gate or a VPN, the app cannot reach it.",
      ],
    },
    {
      heading: "My products or orders are missing",
      body: [
        "Stockroom works out which content types are products, orders and customers. If it picked the wrong ones, open Menu, then Store setup, and choose the right types. In Menu, then App mode, you can switch between Shop and Content.",
        "If your site has no products or orders, Stockroom opens in Content mode, which edits any collection or single type.",
      ],
    },
    {
      heading: "Order alerts are not arriving",
      body: [
        "Alerts need the companion Strapi plugin on your site. In the app, open Menu, then Alerts and push, tap Enable on this phone, then tap Test.",
        "Make sure notifications are allowed for Stockroom in iOS Settings, and that Focus modes are not hiding them.",
      ],
    },
    {
      heading: "Try it without a Strapi site",
      body: ["Tap Explore the demo store on the first screen. It fills the app with sample data so you can try every screen. Nothing is saved to any server."],
    },
    {
      heading: "Removing your data",
      body: [
        "In the app, open Menu and remove the store. This deletes the saved address and login from your device. Deleting the app removes everything it stored.",
        "Your orders, products and content live on your own Strapi site, so manage them there.",
      ],
    },
    {
      heading: "Not affiliated with Strapi",
      body: ["Stockroom is an independent app made by Do Less Studios. Strapi is a trademark of its owner. This app is not made by, endorsed by or affiliated with Strapi."],
    },
  ],
};
