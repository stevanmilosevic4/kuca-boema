"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { landingUtm } from "@/lib/utm";

/**
 * Online forma za rezervaciju. Sama forma živi u aplikaciji za rezervacije
 * (Cloudflare); ovde je samo okvir koji prati njenu visinu.
 */
const FORM_ORIGIN = "https://kuca-boema-rezervacije.stevanmilosevic00.workers.dev";

// Formi prosleđujemo jezik (?lang=en) i UTM oznake, da aplikacija za
// rezervacije može da upiše odakle je gost došao.
// Na /en/reservations/ jezik je uvek engleski (lang="en").
function formUrl(forceLang?: "sr" | "en"): string {
  const p = new URLSearchParams({ embed: "1", ...landingUtm() });
  const lang = forceLang ?? new URLSearchParams(window.location.search).get("lang");
  if (lang === "en" || lang === "sr") p.set("lang", lang);
  return `${FORM_ORIGIN}/rezervacije/?${p.toString()}`;
}

const noSubscribe = () => () => {};

export default function ReservationForm({ lang }: { lang?: "sr" | "en" } = {}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const sent = useRef(false);
  const [height, setHeight] = useState(1100);
  const src = useSyncExternalStore(noSubscribe, () => formUrl(lang), () => undefined);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== FORM_ORIGIN) return;
      const d = e.data as { type?: string; height?: number };
      // Forma javi kad je rezervacija poslata. Brojimo je samo ako je gost
      // prihvatio kolačiće (tada gtag i fbq postoje), i samo jednom.
      if (d?.type === "kb-rezervacije-sent") {
        if (sent.current) return;
        sent.current = true;
        const w = window as unknown as {
          gtag?: (...args: unknown[]) => void;
          fbq?: (...args: unknown[]) => void;
        };
        w.gtag?.("event", "generate_lead", { form_name: "rezervacija" });
        w.fbq?.("track", "Lead", { content_name: "Rezervacija" });
        return;
      }
      if (d?.type === "kb-rezervacije-height" && typeof d.height === "number" && d.height > 200) {
        setHeight(Math.min(d.height, 5000));
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <iframe
      ref={frame}
      src={src}
      title={lang === "en" ? "Book a table online" : "Online rezervacija stola"}
      loading="eager"
      className="block w-full rounded-sm border border-gold/30 bg-cream"
      style={{ height }}
      allow="clipboard-write"
    />
  );
}
