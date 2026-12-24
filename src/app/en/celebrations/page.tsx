import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import SetLang from "@/components/SetLang";
import Celebrations from "@/components/Celebrations";
import { pageAlternates } from "@/data/pages";

export const metadata: Metadata = {
  alternates: pageAlternates("/en/celebrations/"),
  title: "Celebrations and private events in Belgrade",
  description:
    "Celebrations at Kuća Boema in Rakovica, Belgrade: up to 80 guests, private events possible, two connected rooms, garden, high chairs, menu agreed with you.",
  openGraph: {
    title: "Celebrations — Kuća Boema, Belgrade",
    description: "Birthdays, christenings and slava for up to 80 guests in Rakovica, Belgrade.",
    locale: "en_GB",
    type: "website",
    images: ["/logo/og.jpg"],
  },
};

export default function CelebrationsPage() {
  return (
    <PageShell lang="en">
      <SetLang lang="en" />
      <Celebrations lang="en" />
    </PageShell>
  );
}
