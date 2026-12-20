/**
 * Deploy na Cloudflare. Pokreće ga Cloudflare Workers Builds na svaki push na main
 * ("Deploy command": npm run deploy). Token daje sam Cloudflare, nije u repou.
 *
 * Koraci:
 * 1. Nađe D1 bazu po imenu. Ako ne postoji, napravi je (EU).
 * 2. Upiše njen ID u cloudflare.config.ts (samo u build okruženju, ne u git).
 * 3. Build, migracije baze, deploy.
 */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const CONFIG = new URL("../cloudflare.config.ts", import.meta.url);
const DB_NAME = "kuca-boema-rezervacije";

const token = process.env.CLOUDFLARE_API_TOKEN;
let cfg = readFileSync(CONFIG, "utf8");
const account = process.env.CLOUDFLARE_ACCOUNT_ID ?? cfg.match(/accountId: "([0-9a-f]{32})"/)?.[1];
if (!token || !account) {
  console.error("Nedostaje CLOUDFLARE_API_TOKEN ili CLOUDFLARE_ACCOUNT_ID.");
  process.exit(1);
}

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${account}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", ...init?.headers },
  });
  const body = (await res.json()) as { success: boolean; result: T; errors: unknown };
  if (!body.success) throw new Error(`${path}: ${JSON.stringify(body.errors)}`);
  return body.result;
}

const run = (cmd: string, args: string[]) => execFileSync(cmd, args, { stdio: "inherit" });

const found = await api<{ uuid: string; name: string }[]>(`/d1/database?name=${encodeURIComponent(DB_NAME)}`);
let id = found.find((d) => d.name === DB_NAME)?.uuid;
if (!id) {
  console.log(`Pravim D1 bazu ${DB_NAME} (EU)…`);
  id = (await api<{ uuid: string }>("/d1/database", {
    method: "POST",
    body: JSON.stringify({ name: DB_NAME, jurisdiction: "eu" }),
  })).uuid;
}
console.log(`D1 baza: ${id}`);

cfg = cfg.replace(/D1_DATABASE_ID = "[0-9a-f-]{36}"/, `D1_DATABASE_ID = "${id}"`);
writeFileSync(CONFIG, cfg);

run("npm", ["run", "build"]);
run("npx", ["cf", "d1", "migrations", "apply", id, "--dir", "migrations"]);
run("npx", ["cf", "deploy", "--prebuilt"]);
