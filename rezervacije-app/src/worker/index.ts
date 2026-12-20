/**
 * Kuća Boema – rezervacije. Ulazna tačka Workera.
 *
 * - /api/*        API (Hono). Sve ostalo služe statički fajlovi (assets).
 * - /             aplikacija za osoblje (React PWA)
 * - /rezervacije/ forma za goste
 */
import { Hono } from "hono";
import { secureHeaders } from "hono/secure-headers";
import type { Env } from "./env";
import { publicApi } from "./routes/public";
import { liveApi } from "./routes/live";

export { LiveHub } from "./live";

const app = new Hono<{ Bindings: Env }>();

app.use("/api/*", secureHeaders());
app.use("/api/*", async (c, next) => {
  await next();
  // API odgovori se nikad ne indeksiraju.
  c.header("X-Robots-Tag", "noindex, nofollow");
});

app.get("/api/health", async (c) => {
  const row = await c.env.DB.prepare("SELECT count(*) AS n FROM tables").first<{ n: number }>();
  return c.json({ ok: true, env: c.env.APP_ENV, tables: row?.n ?? 0, time: new Date().toISOString() });
});

app.route("/api/public", publicApi);
app.route("/api/live", liveApi);

app.notFound((c) => c.json({ error: "not_found" }, 404));
app.onError((err, c) => {
  console.error(err);
  return c.json({ error: "server_error" }, 500);
});

export default {
  fetch: app.fetch,
} satisfies ExportedHandler<Env>;
