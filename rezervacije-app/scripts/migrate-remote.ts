/** Primenjuje D1 migracije na produkcijsku bazu. ID baze se čita iz cloudflare.config.ts. */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const cfg = readFileSync(new URL("../cloudflare.config.ts", import.meta.url), "utf8");
const id = cfg.match(/D1_DATABASE_ID = "([0-9a-f-]{36})"/)?.[1];
if (!id || id.endsWith("-000000000001")) {
  console.error("D1_DATABASE_ID nije upisan u cloudflare.config.ts");
  process.exit(1);
}
execFileSync("npx", ["cf", "d1", "migrations", "apply", id, "--dir", "migrations"], { stdio: "inherit" });
