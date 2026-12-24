"use client";

// Obaveštenje o kolačićima + analitika (Google Analytics i Microsoft Clarity)
// + Meta piksel za oglašavanje.
// Sve se učitava TEK kada posetilac klikne "Prihvatam" (pristanak po ZZPL-u).
// Izbor se pamti u localStorage i može da se promeni klikom na "Kolačići" u dnu strane.

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { landingUtm } from "@/lib/utm";

const CLARITY_ID = "zx68wo4e2x";
const GA_ID = "G-5YE0T96MDQ";
const META_PIXEL_ID = "1368965551841709";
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

function gaLoaded(): boolean {
  const w = window as unknown as Record<string, unknown>;
  return typeof w.gtag === "function";
}

function loadGa() {
  if (gaLoaded()) return;
  const w = window as unknown as Record<string, unknown>;
  const dataLayer = (w.dataLayer as unknown[] | undefined) ?? [];
  w.dataLayer = dataLayer;
  // gtag mora da ubaci baš `arguments` objekat, ne običan niz.
  const gtag: (...args: unknown[]) => void = function () {
    // eslint-disable-next-line prefer-rest-params
    dataLayer.push(arguments);
  };
  w.gtag = gtag;

  // Ako je gost prihvatio kolačiće tek na drugoj strani, UTM više nije u
  // adresi — zato ga prosleđujemo sa prve strane.
  const utm = landingUtm();
  const campaign: Record<string, string> = {};
  if (utm.utm_source) campaign.campaign_source = utm.utm_source;
  if (utm.utm_medium) campaign.campaign_medium = utm.utm_medium;
  if (utm.utm_campaign) campaign.campaign_name = utm.utm_campaign;
  if (utm.utm_content) campaign.campaign_content = utm.utm_content;
  if (utm.utm_term) campaign.campaign_term = utm.utm_term;

  gtag("js", new Date());
  gtag("config", GA_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    ...campaign,
  });

  const s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(s);
}

function pixelLoaded(): boolean {
  const w = window as unknown as Record<string, unknown>;
  return typeof w.fbq === "function";
}

type Fbq = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: Fbq;
  loaded: boolean;
  version: string;
};

function loadPixel() {
  if (pixelLoaded()) return;
  const w = window as unknown as Record<string, unknown>;
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  } as Fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  w.fbq = fbq;
  if (!w._fbq) w._fbq = fbq;
  fbq("init", META_PIXEL_ID);

  const s = document.createElement("script");
  s.async = true;
  s.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(s);
}

// Poziva se pri svakom otvaranju strane (template se ponovo montira).
function trackPixelPage(pathname: string) {
  const w = window as unknown as { fbq?: (...args: unknown[]) => void };
  if (!w.fbq) return;
  w.fbq("track", "PageView");
  if (pathname.includes("/rezervacije")) {
    w.fbq("track", "ViewContent", { content_name: "Rezervacije" });
  }
}

function loadAnalytics() {
  loadClarity();
  loadGa();
  loadPixel();
}

function clearAnalyticsCookies() {
  for (const name of ["_clck", "_clsk", "_ga", "_ga_" + GA_ID.slice(2), "_fbp", "_fbc"]) {
    document.cookie = name + "=; Max-Age=0; path=/";
    document.cookie = name + "=; Max-Age=0; path=/; domain=.kucaboema.rs";
  }
}

const TEXT = {
  sr: {
    title: "Kolačići",
    body: "Ovaj sajt koristi kolačiće za analitiku i oglašavanje.",
    question: "Da li se slažete?",
    accept: "Prihvatam",
    decline: "Ne prihvatam",
    reopen: "Kolačići",
  },
  en: {
    title: "Cookies",
    body: "This site uses cookies for analytics and advertising.",
    question: "Do you agree?",
    accept: "Accept",
    decline: "Decline",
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
    if (saved === "granted") {
      loadAnalytics();
      trackPixelPage(window.location.pathname);
    }
    setOpen(saved === null);
    setReady(true);
  }, []);

  function decide(v: Choice) {
    saveChoice(v);
    setOpen(false);
    if (v === "granted") {
      loadAnalytics();
      trackPixelPage(window.location.pathname);
    } else {
      clearAnalyticsCookies();
      // Ako je analitika već radila u ovoj poseti, osveži stranu da se ugasi.
      if (clarityLoaded() || gaLoaded() || pixelLoaded()) window.location.reload();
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
                {t.body} <strong className="font-semibold">{t.question}</strong>
              </p>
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
