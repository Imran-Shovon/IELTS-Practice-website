"use client";

import { useEffect } from "react";

/** Scrolls a horizontal chip row so its current chip is visible (phones). */
export function ScrollActiveChip({ selector }: { selector: string }) {
  useEffect(() => {
    const row = document.querySelector<HTMLElement>(selector);
    const active = row?.querySelector<HTMLElement>("[aria-current='page']");
    if (row && active) row.scrollLeft = active.offsetLeft - row.offsetLeft - 16;
  });
  return null;
}
