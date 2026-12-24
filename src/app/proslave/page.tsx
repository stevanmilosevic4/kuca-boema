import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Celebrations from "@/components/Celebrations";
import { pageAlternates } from "@/data/pages";

// Primarna ključna reč: "kafana za proslave Beograd"
export const metadata: Metadata = {
  alternates: pageAlternates("/proslave/"),
  title: "Restoran i kafana za proslave, Beograd",
  description:
    "Proslave u Kući Boema u Rakovici: do 80 gostiju, i zatvorene, dve povezane sale, bašta, stolice za decu, meni po dogovoru. Pozovite za cenu.",
};

export default function ProslavePage() {
  return (
    <PageShell>
      <Celebrations lang="sr" />
    </PageShell>
  );
}
