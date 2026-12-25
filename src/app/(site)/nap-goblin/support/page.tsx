import type { Metadata } from "next";
import { NAP_GOBLIN_SUPPORT } from "@/lib/napgoblin";
import { LegalDoc } from "@/components/sections/LegalDoc";

export const metadata: Metadata = {
  title: NAP_GOBLIN_SUPPORT.title,
  description: NAP_GOBLIN_SUPPORT.intro,
  alternates: { canonical: "/nap-goblin/support" },
};

export default function NapGoblinSupportPage() {
  return <LegalDoc page={NAP_GOBLIN_SUPPORT} />;
}
