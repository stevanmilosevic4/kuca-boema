/** Vreme i datumi. Sve se računa u vremenskoj zoni restorana (Europe/Belgrade). */

/** Današnji datum u zoni, "YYYY-MM-DD". */
export function todayInZone(timeZone: string, now: Date = new Date()): string {
  // en-CA daje format YYYY-MM-DD
  return new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** Trenutno vreme u zoni, "HH:MM". */
export function nowTimeInZone(timeZone: string, now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(now);
}

/** Dodaje dane na datum "YYYY-MM-DD" (kalendarski, bez vremenske zone). */
export function addDays(date: string, days: number): string {
  const [y, m, d] = date.split("-").map(Number);
  const t = new Date(Date.UTC(y, m - 1, d + days));
  return t.toISOString().slice(0, 10);
}

/** ISO dan u nedelji za datum "YYYY-MM-DD": 1 = ponedeljak ... 7 = nedelja. */
export function isoWeekday(date: string): 1 | 2 | 3 | 4 | 5 | 6 | 7 {
  const [y, m, d] = date.split("-").map(Number);
  const wd = new Date(Date.UTC(y, m - 1, d)).getUTCDay(); // 0 = nedelja
  return (wd === 0 ? 7 : wd) as 1 | 2 | 3 | 4 | 5 | 6 | 7;
}

/** "HH:MM" -> minuti od ponoći. */
export function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

/** Minuti od ponoći -> "HH:MM". */
export function fromMinutes(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}
