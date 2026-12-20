import { exports } from "cloudflare:workers";
import type { LiveHub } from "./live";

export interface Env {
  DB: D1Database;
  ASSETS: Fetcher;
  RESTAURANT_ID: string;
  APP_ENV: string;
}

/** Kanal za osvežavanje uživo: jedan LiveHub po restoranu. */
export function liveHub(env: Env): DurableObjectStub<LiveHub> {
  const ns = (exports as unknown as { LiveHub: DurableObjectNamespace<LiveHub> }).LiveHub;
  return ns.get(ns.idFromName(env.RESTAURANT_ID));
}
