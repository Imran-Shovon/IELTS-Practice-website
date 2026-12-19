"use client";

import { useEffect } from "react";
import { subscribeTheme } from "@/lib/theme";

/** Follow browser and cross-tab changes on every route, even without a switcher. */
export function ThemeSync() {
  useEffect(() => subscribeTheme(() => {}), []);
  return null;
}
