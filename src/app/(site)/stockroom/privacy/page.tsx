import type { Metadata } from "next";
import { STOCKROOM_PRIVACY } from "@/lib/stockroom";
import { LegalDoc } from "@/components/sections/LegalDoc";

export const metadata: Metadata = {
  title: STOCKROOM_PRIVACY.title,
  description: STOCKROOM_PRIVACY.intro,
  alternates: { canonical: "/stockroom/privacy" },
};

export default function StockroomPrivacyPage() {
  return <LegalDoc page={STOCKROOM_PRIVACY} />;
}
