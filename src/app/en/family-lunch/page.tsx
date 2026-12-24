import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import SetLang from "@/components/SetLang";
import FamilyLunchPage from "@/components/FamilyLunchPage";
import { pageAlternates } from "@/data/pages";

export const metadata: Metadata = {
  alternates: pageAlternates("/en/family-lunch/"),
  title: "Family lunch in Rakovica, Belgrade",
  description:
    "Family lunch at Kuća Boema in Rakovica, Belgrade: quieter tables, high chairs, a garden, homemade soups, cooked dishes and grill. No music during the day.",
  openGraph: {
    title: "Family lunch — Kuća Boema, Belgrade",
    description: "Quieter tables, high chairs, a garden and Serbian home cooking in Rakovica.",
    locale: "en_GB",
    type: "website",
    images: ["/logo/og.jpg"],
  },
};

export default function FamilyLunchEnPage() {
  return (
    <PageShell lang="en">
      <SetLang lang="en" />
      <FamilyLunchPage lang="en" />
    </PageShell>
  );
}
