/**
 * Javni API za formu gosta.
 *
 * Pravilo iz briefa (11): javna forma nikad ne čita bazu rezervacija.
 * Ovde se čitaju samo podešavanja restorana: radno vreme, tekstovi, pravila forme.
 */
import { Hono } from "hono";
import type { Env } from "../env";
import type { RestaurantSettings } from "../../shared/settings";
import { todayInZone } from "../../shared/time";

export const publicApi = new Hono<{ Bindings: Env }>();

publicApi.get("/config", async (c) => {
  const rid = c.env.RESTAURANT_ID;
  const r = await c.env.DB.prepare(
    "SELECT name, address, phone, phone2, timezone, settings FROM restaurants WHERE id = ?",
  )
    .bind(rid)
    .first<{ name: string; address: string; phone: string; phone2: string | null; timezone: string; settings: string }>();
  if (!r) return c.json({ error: "not_found" }, 404);

  const s = JSON.parse(r.settings) as RestaurantSettings;
  const today = todayInZone(r.timezone);
  const closed = await c.env.DB.prepare(
    "SELECT date FROM closed_dates WHERE restaurant_id = ? AND date >= ? ORDER BY date",
  )
    .bind(rid, today)
    .all<{ date: string }>();

  c.header("Cache-Control", "public, max-age=60");
  return c.json({
    name: r.name,
    address: r.address,
    phone: r.phone,
    phone2: r.phone2,
    timezone: r.timezone,
    today,
    hours: s.hours,
    slotOverrides: s.slotOverrides,
    closedDates: closed.results.map((x) => x.date),
    form: s.form,
    bajadere: { quickPersons: s.bajadere.quickPersons },
    texts: s.texts,
    heardFromOptions: s.heardFromOptions,
  });
});
