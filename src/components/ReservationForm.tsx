"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Online forma za rezervaciju. Sama forma živi u aplikaciji za rezervacije
 * (Cloudflare); ovde je samo okvir koji prati njenu visinu.
 */
const FORM_ORIGIN = "https://kuca-boema-rezervacije.stevanmilosevic00.workers.dev";

export default function ReservationForm() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(1100);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== FORM_ORIGIN) return;
      const d = e.data as { type?: string; height?: number };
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
      src={`${FORM_ORIGIN}/rezervacije/?embed=1`}
      title="Online rezervacija stola"
      loading="eager"
      className="block w-full rounded-sm border border-gold/30 bg-cream"
      style={{ height }}
      allow="clipboard-write"
    />
  );
}
