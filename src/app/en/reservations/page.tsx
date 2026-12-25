import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import SetLang from "@/components/SetLang";
import ReservationForm from "@/components/ReservationForm";
import GoodToKnow from "@/components/GoodToKnow";
import { pageAlternates } from "@/data/pages";
import { facts } from "@/data/site";

// Same form and same sending as /rezervacije/, shown in English.
export const metadata: Metadata = {
  alternates: pageAlternates("/en/reservations/"),
  title: "Book a table online",
  description:
    "Book a table at Kuća Boema in Rakovica, Belgrade, online in a minute. We confirm by message or phone. Tue–Sat 09:00–23:00, Sun 10:00–20:00.",
  openGraph: {
    title: "Book a table — Kuća Boema, Belgrade",
    description: "Online booking for Kuća Boema, a Serbian restaurant in Rakovica, Belgrade.",
    locale: "en_GB",
    type: "website",
    images: ["/logo/og.jpg"],
  },
};

const link = "text-wine underline decoration-gold underline-offset-4 hover:text-gold";

export default function ReservationsPage() {
  return (
    <PageShell lang="en">
      <SetLang lang="en" />
      <p className="mb-3 text-sm uppercase tracking-[0.3em] text-gold">
        Kuća Boema · Rakovica · Belgrade
      </p>
      <h1 className="font-display text-4xl text-wine sm:text-5xl">Book a table</h1>
      <div className="rule-gold my-6 max-w-xs" />

      <p className="mb-4 text-ink-soft leading-relaxed">
        Booking takes a minute: fill in the form below and tell us when you are
        coming and how many of you there are. For weekends and music evenings,
        book at least a day ahead.
      </p>

      <div className="my-8">
        <ReservationForm lang="en" />
      </div>

      <GoodToKnow lang="en" />

      <h2 className="mt-10 font-display text-2xl text-wine">Opening hours and address</h2>
      <p className="mt-3 text-ink-soft leading-relaxed">
        {facts.en.hours}
        <br />
        {facts.en.address}.
      </p>

      <h2 className="mt-10 font-display text-2xl text-wine">Takeaway</h2>
      <p className="mt-3 text-ink-soft leading-relaxed">
        We don&apos;t deliver, but every dish, including roast pork by the kilo,
        can be ordered ahead and picked up ready at the agreed time.
      </p>

      <p className="mt-8 text-ink-soft">
        Coming with family? See{" "}
        <Link href="/en/family-lunch/" className={link}>
          family lunch
        </Link>
        . Planning a larger group? See{" "}
        <Link href="/en/celebrations/" className={link}>
          celebrations
        </Link>{" "}
        or go back to the{" "}
        <Link href="/en/" className={link}>
          English page
        </Link>
        .
      </p>
    </PageShell>
  );
}
