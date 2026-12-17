"use client";

import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

/** Renders children only in the browser (after hydration), `fallback` on the server. */
export function ClientOnly({
  children,
  fallback = null,
}: {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}) {
  const isClient = useSyncExternalStore(noopSubscribe, () => true, () => false);
  return isClient ? children : fallback;
}
