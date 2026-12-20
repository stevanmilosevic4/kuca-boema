import { useEffect, useRef, useState } from "react";

export type LiveState = "connecting" | "online" | "offline";

/**
 * Drži WebSocket vezu sa /api/live i sam se ponovo povezuje.
 * onChanged se poziva kad server javi da se nešto promenilo.
 */
export function useLive(onChanged?: (entity: string, id?: string) => void): LiveState {
  const [state, setState] = useState<LiveState>("connecting");
  const cb = useRef(onChanged);
  cb.current = onChanged;

  useEffect(() => {
    let ws: WebSocket | null = null;
    let retry = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let ping: ReturnType<typeof setInterval> | undefined;
    let stopped = false;

    const connect = () => {
      setState("connecting");
      const proto = location.protocol === "https:" ? "wss:" : "ws:";
      ws = new WebSocket(`${proto}//${location.host}/api/live`);
      ws.onopen = () => {
        retry = 0;
        setState("online");
        ping = setInterval(() => ws?.readyState === 1 && ws.send("ping"), 25_000);
      };
      ws.onmessage = (e) => {
        if (e.data === "pong") return;
        try {
          const msg = JSON.parse(e.data);
          if (msg.type === "changed") cb.current?.(msg.entity, msg.id);
        } catch {
          // ignoriši
        }
      };
      ws.onclose = () => {
        clearInterval(ping);
        if (stopped) return;
        setState("offline");
        retry = Math.min(retry + 1, 6);
        timer = setTimeout(connect, 1000 * 2 ** (retry - 1));
      };
    };

    connect();
    const onVisible = () => {
      if (document.visibilityState === "visible" && ws?.readyState !== 1) {
        clearTimeout(timer);
        retry = 0;
        connect();
      }
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      stopped = true;
      clearTimeout(timer);
      clearInterval(ping);
      document.removeEventListener("visibilitychange", onVisible);
      ws?.close();
    };
  }, []);

  return state;
}
