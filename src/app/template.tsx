"use client";

// Obaveštenje o kolačićima + Microsoft Clarity.
// Clarity se učitava TEK kada posetilac klikne "Prihvatam" (pristanak po ZZPL-u).
// Izbor se pamti u localStorage i može da se promeni klikom na "Kolačići" u dnu strane.

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

const CLARITY_ID = "zx68wo4e2x";
const STORAGE_KEY = "kb-cookie-consent";

type Choice = "granted" | "denied";

function readChoice(): Choice | null {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

function saveChoice(v: Choice) {
  try {
    window.localStorage.setItem(STORAGE_KEY, v);
  } catch {
    // localStorage nije dostupan — izbor važi samo za ovu posetu.
  }
}

function clarityLoaded(): boolean {
  const w = window as unknown as Record<string, unknown>;
  return typeof w.clarity === "function";
}

function loadClarity() {
  if (clarityLoaded()) return;
  const w = window as unknown as Record<string, unknown>;
  const queue: unknown[] = [];
  const fn = (...args: unknown[]) => {
    queue.push(args);
  };
  (fn as unknown as { q: unknown[] }).q = queue;
  w.clarity = fn;
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://www.clarity.ms/tag/" + CLARITY_ID;
  document.head.appendChild(s);
}

function clearClarityCookies() {
  for (const name of ["_clck", "_clsk"]) {
    document.cookie = name + "=; Max-Age=0; path=/";
    document.cookie = name + "=; Max-Age=0; path=/; domain=.kucaboema.rs";
  }
}

const TEXT = {
  sr: {
    title: "Kolačići",
    body: "Koristimo Microsoft Clarity da vidimo kako se sajt koristi (klikovi, skrolovanje, snimak posete) i da ga popravimo. Za to su potrebni kolačići i vaš pristanak. Podatke za nas obrađuje Microsoft. Bez pristanka sajt radi isto.",
    question: "Da li se slažete?",
    accept: "Prihvatam",
    decline: "Ne prihvatam",
    note: "Pristanak možete povući kad god želite, klikom na „Kolačići“ u dnu strane. Rukovalac: Nikola Milošević PR, ugostiteljska radnja Restoran Boemska kuća, office@kucaboema.rs.",
    reopen: "Kolačići",
  },
  en: {
    title: "Cookies",
    body: "We use Microsoft Clarity to see how the site is used (clicks, scrolling, session replay) so we can improve it. This needs cookies and your consent. Microsoft processes the data for us. The site works the same without consent.",
    question: "Do you agree?",
    accept: "Accept",
    decline: "Decline",
    note: "You can withdraw consent at any time via “Cookies” at the bottom of the page. Controller: Nikola Milošević PR, Restoran Boemska kuća, office@kucaboema.rs.",
    reopen: "Cookies",
  },
};

export default function Template({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/";
  const t = pathname.startsWith("/en") || pathname.startsWith("/ru") ? TEXT.en : TEXT.sr;

  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const saved = readChoice();
    if (saved === "granted") loadClarity();
    setOpen(saved === null);
    setReady(true);
  }, []);

  function decide(v: Choice) {
    saveChoice(v);
    setOpen(false);
    if (v === "granted") {
      loadClarity();
    } else {
      clearClarityCookies();
      // Ako je Clarity već radio u ovoj poseti, osveži stranu da se ugasi.
      if (clarityLoaded()) window.location.reload();
    }
  }

  return (
    <>
      {children}
      {ready && open && (
        <div
          role="dialog"
          aria-live="polite"
          aria-label={t.title}
          className="fixed inset-x-0 bottom-0 z-50 border-t border-gold/40 bg-wine-dark text-cream shadow-2xl"
        >
          <div className="mx-auto flex max-w-5xl flex-col gap-3 px-5 py-4 md:flex-row md:items-center md:gap-6">
            <div className="flex-1 text-sm leading-relaxed">
              <p>
                <strong className="font-semibold text-gold-soft">{t.title}.</strong>{" "}
                {t.body} <strong className="font-semibold">{t.question}</strong>
              </p>
              <p className="mt-1 text-xs opacity-75">{t.note}</p>
            </div>
            <div className="flex shrink-0 gap-3">
              <button
                type="button"
                onClick={() => decide("denied")}
                className="min-w-32 rounded-full border border-cream/60 px-5 py-2 text-sm font-medium text-cream hover:bg-cream/10"
              >
                {t.decline}
              </button>
              <button
                type="button"
                onClick={() => decide("granted")}
                className="min-w-32 rounded-full border border-gold bg-gold px-5 py-2 text-sm font-medium text-wine-dark hover:bg-gold-soft"
              >
                {t.accept}
              </button>
            </div>
          </div>
        </div>
      )}
      {ready && !open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed bottom-2 left-2 z-40 rounded-full bg-wine-dark/80 px-3 py-1 text-xs text-cream/90 hover:bg-wine-dark"
        >
          {t.reopen}
        </button>
      )}
    </>
  );
}
