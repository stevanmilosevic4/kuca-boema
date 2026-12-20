/**
 * /api/live – WebSocket veza za osvežavanje uživo.
 *
 * Za sada kanal šalje samo signal "nešto se promenilo", bez podataka o gostima.
 * U koraku 4 (logovanje) veza traži ulogovanog korisnika.
 */
import { Hono } from "hono";
import { liveHub, type Env } from "../env";

export const liveApi = new Hono<{ Bindings: Env }>();

liveApi.get("/", async (c) => {
  if (c.req.header("Upgrade") !== "websocket") {
    return c.json({ error: "expected_websocket" }, 426);
  }
  return liveHub(c.env).fetch(c.req.raw);
});

/** Pomoćna funkcija za ostale rute: javi svim uređajima da se nešto promenilo. */
export async function notifyChanged(env: Env, entity: string, id?: string) {
  await liveHub(env).broadcast({ type: "changed", entity, id, at: Date.now() });
}
