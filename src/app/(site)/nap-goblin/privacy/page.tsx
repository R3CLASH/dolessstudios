import type { Metadata } from "next";
import { NAP_GOBLIN_PRIVACY } from "@/lib/napgoblin";
import { LegalDoc } from "@/components/sections/LegalDoc";

export const metadata: Metadata = {
  title: NAP_GOBLIN_PRIVACY.title,
  description: NAP_GOBLIN_PRIVACY.intro,
  alternates: { canonical: "/nap-goblin/privacy" },
};

export default function NapGoblinPrivacyPage() {
  return <LegalDoc page={NAP_GOBLIN_PRIVACY} />;
}
