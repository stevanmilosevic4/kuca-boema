import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import FamilyLunchPage from "@/components/FamilyLunchPage";
import { pageAlternates } from "@/data/pages";

export const metadata: Metadata = {
  alternates: pageAlternates("/porodicni-rucak/"),
  title: "Porodični ručak u Rakovici",
  description:
    "Porodični ručak u Kući Boema u Rakovici: mirniji stolovi, stolice za decu, bašta, domaće supe, kuvana jela i roštilj. Preko dana nema muzike.",
};

export default function PorodicniRucakPage() {
  return (
    <PageShell>
      <FamilyLunchPage lang="sr" />
    </PageShell>
  );
}
