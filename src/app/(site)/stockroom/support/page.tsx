import type { Metadata } from "next";
import { STOCKROOM_SUPPORT } from "@/lib/stockroom";
import { LegalDoc } from "@/components/sections/LegalDoc";

export const metadata: Metadata = {
  title: STOCKROOM_SUPPORT.title,
  description: STOCKROOM_SUPPORT.intro,
  alternates: { canonical: "/stockroom/support" },
};

export default function StockroomSupportPage() {
  return <LegalDoc page={STOCKROOM_SUPPORT} />;
}
