/**
 * LiveHub – jedan Durable Object po restoranu.
 *
 * Svi uređaji osoblja drže WebSocket vezu ovde. Kada se nešto promeni
 * (novi zahtev, potvrda, sto oslobođen), Worker pozove broadcast() i svi
 * ekrani se osveže sami. Koristi WebSocket Hibernation: dok nema poruka,
 * objekat spava i ne troši ništa.
 *
 * U koraku 6 ovde ide i "u obradi": ko trenutno drži koji zahtev otvoren.
 */
import { DurableObject } from "cloudflare:workers";
import type { Env } from "./env";

export type LiveMessage =
  | { type: "hello"; at: number; clients: number }
  | { type: "changed"; entity: string; id?: string; at: number }
  | { type: "pong"; at: number };

export class LiveHub extends DurableObject<Env> {
  async fetch(request: Request): Promise<Response> {
    if (request.headers.get("Upgrade") !== "websocket") {
      return new Response("expected websocket", { status: 426 });
    }
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    this.ctx.acceptWebSocket(server);
    // Odgovor na "ping" bez buđenja objekta.
    this.ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("ping", "pong"));
    server.send(
      JSON.stringify({
        type: "hello",
        at: Date.now(),
        clients: this.ctx.getWebSockets().length,
      } satisfies LiveMessage),
    );
    return new Response(null, { status: 101, webSocket: client });
  }

  /** Šalje poruku svim povezanim uređajima. */
  async broadcast(msg: LiveMessage): Promise<number> {
    const data = JSON.stringify(msg);
    const sockets = this.ctx.getWebSockets();
    for (const ws of sockets) {
      try {
        ws.send(data);
      } catch {
        // veza je već zatvorena
      }
    }
    return sockets.length;
  }

  async webSocketMessage(): Promise<void> {
    // Klijenti za sada ne šalju ništa osim "ping" (automatski odgovor).
  }

  async webSocketClose(ws: WebSocket, code: number): Promise<void> {
    try {
      ws.close(code, "bye");
    } catch {
      // već zatvoreno
    }
  }
}
