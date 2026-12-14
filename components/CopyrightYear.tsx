"use client";

import { useSyncExternalStore } from "react";

function currentYear() {
  return new Date().getUTCFullYear();
}

function subscribe(refresh: () => void) {
  // Wake at UTC midnight without relying on a rebuild or a year-long timer.
  let timer: number;
  function schedule() {
    const now = new Date();
    const midnight = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1);
    timer = window.setTimeout(() => {
      refresh();
      schedule();
    }, midnight - now.getTime());
  }
  schedule();
  document.addEventListener("visibilitychange", refresh);
  window.addEventListener("pageshow", refresh);
  return () => {
    window.clearTimeout(timer);
    document.removeEventListener("visibilitychange", refresh);
    window.removeEventListener("pageshow", refresh);
  };
}

export default function CopyrightYear() {
  const year = useSyncExternalStore(subscribe, currentYear, currentYear);
  return <span suppressHydrationWarning>{year}</span>;
}
