// UTM oznake iz linka kojim je gost došao (Instagram, Viber, QR…).
// Pamte se samo u memoriji ove posete — bez kolačića i bez localStorage-a.

const KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

const landing: Record<string, string> = {};

if (typeof window !== "undefined") {
  const q = new URLSearchParams(window.location.search);
  for (const k of KEYS) {
    const v = q.get(k);
    if (v) landing[k] = v.slice(0, 100);
  }
}

export function landingUtm(): Record<string, string> {
  return landing;
}
