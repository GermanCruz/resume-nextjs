"use client";

import { useEffect } from "react";

// Reports back once the page has been visible for 4 seconds.
export function EngagedBeacon({ code }: { code: string }) {
  useEffect(() => {
    let sent = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const send = () => {
      if (sent) return;
      sent = true;
      const body = JSON.stringify({ code });
      if (!navigator.sendBeacon?.("/api/beacon", body)) {
        fetch("/api/beacon", { method: "POST", body, keepalive: true }).catch(() => {});
      }
    };
    const arm = () => {
      clearTimeout(timer);
      if (document.visibilityState === "visible") timer = setTimeout(send, 4000);
    };
    arm();
    document.addEventListener("visibilitychange", arm);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", arm);
    };
  }, [code]);
  return null;
}
