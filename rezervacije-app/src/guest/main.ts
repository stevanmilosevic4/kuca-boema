/**
 * Forma za goste – osnova (korak 2). Ceo tok dolazi u koraku 3.
 * Bez Reacta: mala i brza i na slabom internetu.
 */
import "../shared/brand.css";

interface PublicConfig {
  phone: string;
  texts: { sr: { callHint: string } };
}

/** +381605009551 -> 060 500 9551 */
function displayPhone(e164: string): string {
  const local = e164.replace(/^\+381/, "0");
  return local.replace(/^(\d{3})(\d{3})(\d+)$/, "$1 $2 $3");
}

async function init() {
  try {
    const res = await fetch("/api/public/config");
    if (!res.ok) return;
    const cfg = (await res.json()) as PublicConfig;
    const call = document.getElementById("call") as HTMLAnchorElement | null;
    if (call) call.href = `tel:${cfg.phone}`;
    const phone = document.getElementById("call-phone");
    if (phone) phone.textContent = displayPhone(cfg.phone);
    const hint = document.getElementById("call-hint");
    if (hint) hint.textContent = cfg.texts.sr.callHint;
  } catch {
    // Bez interneta ostaje telefon iz HTML-a.
  }
}

init();
