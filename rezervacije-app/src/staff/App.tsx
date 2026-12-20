/**
 * Aplikacija za osoblje – osnova (korak 2).
 * Donja navigacija: Zahtevi · Dan · Gosti · Više. Ekrani se pune u narednim koracima.
 */
import { useEffect, useState, type ReactNode } from "react";
import { useLive, type LiveState } from "./useLive";

type Tab = "zahtevi" | "dan" | "gosti" | "vise";

const TABS: { id: Tab; label: string; icon: ReactNode }[] = [
  { id: "zahtevi", label: "Zahtevi", icon: <IconInbox /> },
  { id: "dan", label: "Dan", icon: <IconCalendar /> },
  { id: "gosti", label: "Gosti", icon: <IconPeople /> },
  { id: "vise", label: "Više", icon: <IconMore /> },
];

function tabFromPath(): Tab {
  const p = location.pathname.replace(/^\/+/, "").split("/")[0];
  return (TABS.find((t) => t.id === p)?.id ?? "zahtevi") as Tab;
}

export function App() {
  const [tab, setTab] = useState<Tab>(tabFromPath);
  const live = useLive();

  useEffect(() => {
    const onPop = () => setTab(tabFromPath());
    addEventListener("popstate", onPop);
    return () => removeEventListener("popstate", onPop);
  }, []);

  const go = (t: Tab) => {
    if (t === tab) return;
    history.pushState(null, "", `/${t}`);
    setTab(t);
  };

  return (
    <div className="flex min-h-dvh flex-col bg-bg text-text">
      <header className="sticky top-0 z-10 border-b border-line bg-wine-dark pt-[env(safe-area-inset-top)] text-cream">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-3">
          <img src="/icons/kucica.png" alt="" width={36} height={36} className="rounded-sm" />
          <div className="flex-1">
            <p className="font-display text-xl leading-tight">Kuća Boema</p>
            <p className="text-xs uppercase tracking-[0.25em] text-gold-soft">osoblje</p>
          </div>
          <LiveBadge state={live} />
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-28 pt-6">
        {tab === "zahtevi" && <Placeholder title="Zahtevi" step="6" text="Ovde stižu novi zahtevi gostiju, na čekanju, najnoviji gore." />}
        {tab === "dan" && <Placeholder title="Dan" step="8" text="Lista, Osa i Sala za izabrani datum." />}
        {tab === "gosti" && <Placeholder title="Gosti" step="9" text="Baza gostiju i nezavršeni zahtevi." />}
        {tab === "vise" && <More />}
      </main>

      <nav
        aria-label="Glavna navigacija"
        className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)]"
      >
        <ul className="mx-auto grid max-w-3xl grid-cols-4">
          {TABS.map((t) => {
            const active = t.id === tab;
            return (
              <li key={t.id}>
                <button
                  type="button"
                  onClick={() => go(t.id)}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-16 w-full flex-col items-center justify-center gap-1 text-sm font-medium ${
                    active ? "text-accent" : "text-text-soft"
                  }`}
                >
                  <span className={`h-6 w-6 ${active ? "" : "opacity-80"}`}>{t.icon}</span>
                  {t.label}
                  <span className={`h-0.5 w-8 rounded ${active ? "bg-gold" : "bg-transparent"}`} />
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

function LiveBadge({ state }: { state: LiveState }) {
  const map = {
    online: { text: "Uživo", dot: "bg-st-free" },
    connecting: { text: "Povezivanje…", dot: "bg-gold" },
    offline: { text: "Nema veze", dot: "bg-st-busy" },
  }[state];
  return (
    <span className="flex items-center gap-2 rounded-full bg-black/25 px-3 py-1 text-xs" role="status">
      <span className={`h-2.5 w-2.5 rounded-full ${map.dot}`} aria-hidden />
      {map.text}
    </span>
  );
}

function Placeholder({ title, text, step }: { title: string; text: string; step: string }) {
  return (
    <section>
      <h1 className="font-display text-3xl text-accent">{title}</h1>
      <div className="rule-gold my-4 max-w-xs" />
      <p className="text-text-soft">{text}</p>
      <p className="mt-6 rounded-md border border-dashed border-line bg-surface-2 p-4 text-sm text-text-soft">
        Ovaj ekran se gradi u koraku {step}.
      </p>
    </section>
  );
}

function More() {
  const [theme, setTheme] = useState(() => localStorage.getItem("kb-theme") || "system");
  const apply = (t: string) => {
    localStorage.setItem("kb-theme", t);
    setTheme(t);
    const dark = t === "dark" || (t === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.classList.toggle("dark", dark);
  };
  return (
    <section>
      <h1 className="font-display text-3xl text-accent">Više</h1>
      <div className="rule-gold my-4 max-w-xs" />
      <h2 className="mb-2 font-medium">Tema</h2>
      <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Tema">
        {[
          ["light", "Svetla"],
          ["dark", "Tamna"],
          ["system", "Kao telefon"],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={theme === id}
            onClick={() => apply(id)}
            className={`min-h-12 rounded-md border px-3 font-medium ${
              theme === id ? "border-accent bg-accent text-accent-contrast" : "border-line bg-surface"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="mt-6 text-sm text-text-soft">Statistike, Podešavanja, Dnevnik izmena, Pomoć i Profil dolaze u narednim koracima.</p>
    </section>
  );
}

/* Ikone (jednostavne, bez biblioteke) */
function IconInbox() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M22 12h-6l-2 3h-4l-2-3H2" />
      <path d="M5.5 5h13l3.5 7v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z" />
    </svg>
  );
}
function IconCalendar() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}
function IconPeople() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="9" cy="8" r="4" />
      <path d="M2 21v-1a6 6 0 0 1 12 0v1M16 4a4 4 0 0 1 0 8M22 21v-1a6 6 0 0 0-4-5.7" />
    </svg>
  );
}
function IconMore() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <circle cx="5" cy="12" r="2" />
      <circle cx="12" cy="12" r="2" />
      <circle cx="19" cy="12" r="2" />
    </svg>
  );
}
