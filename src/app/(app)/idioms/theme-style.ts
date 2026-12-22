import {
  BriefcaseBusiness,
  Clock,
  HeartPulse,
  MessagesSquare,
  Puzzle,
  Smile,
  TrendingUp,
  Trophy,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { IdiomTheme } from "@/lib/idioms/types";

/** Icon and accent colour for each theme (used as a tint, never for text). */
export const THEME_STYLE: Record<IdiomTheme, { icon: LucideIcon; color: string }> = {
  feelings: { icon: Smile, color: "oklch(0.68 0.16 50)" },
  people: { icon: Users, color: "oklch(0.62 0.15 10)" },
  "study-work": { icon: BriefcaseBusiness, color: "oklch(0.58 0.15 260)" },
  success: { icon: Trophy, color: "oklch(0.72 0.15 85)" },
  money: { icon: Wallet, color: "oklch(0.62 0.14 155)" },
  time: { icon: Clock, color: "oklch(0.62 0.13 220)" },
  problems: { icon: Puzzle, color: "oklch(0.6 0.17 300)" },
  health: { icon: HeartPulse, color: "oklch(0.63 0.18 25)" },
  change: { icon: TrendingUp, color: "oklch(0.6 0.13 190)" },
  talk: { icon: MessagesSquare, color: "oklch(0.58 0.16 280)" },
};

export const tint = (color: string, pct = 14) => ({
  backgroundColor: `color-mix(in oklch, ${color} ${pct}%, transparent)`,
  color,
});
