/**
 * Cloudflare podešavanje: jedan Worker za API, formu za goste i aplikaciju za osoblje.
 *
 * D1 migracije su u ./migrations i primenjuju se komandom
 *   npm run db:migrate:local   (lokalno)
 *   npm run db:migrate:remote  (produkcija; radi i GitHub Actions pri deployu)
 */
import { bindings, defineConfig, exports } from "cf/config";

/** ID D1 baze. Upisuje se posle `cf d1 create` (korak 2, deploy). */
export const D1_DATABASE_ID = "7b1d6c2e-0000-4000-8000-000000000001";

export default defineConfig({
  accountId: "6d1ddb85472f65b692c44f66f3a9ce98",
  worker: {
    name: "kuca-boema-rezervacije",
    compatibilityDate: "2026-12-01",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "src/worker/index.ts",
    observability: { enabled: true },
    assets: {
      notFoundHandling: "single-page-application",
      runWorkerFirst: ["/api/*"],
    },
    env: {
      RESTAURANT_ID: bindings.text("kb"),
      APP_ENV: bindings.text("preview"),
      DB: bindings.d1({ name: "kuca-boema-rezervacije", id: D1_DATABASE_ID }),
    },
    exports: {
      // Kanal za osvežavanje uživo (src/worker/live.ts)
      LiveHub: exports.durableObject({ storage: "sqlite" }),
    },
  },
});
