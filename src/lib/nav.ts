import {
  BookOpen,
  ChartLine,
  ClipboardCheck,
  House,
  Mic,
  NotebookPen,
  PenLine,
  Settings,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";

export type NavItem = { href: string; label: string; icon: LucideIcon; hint?: string };

export const NAV_GROUPS: { title?: string; items: NavItem[] }[] = [
  { items: [{ href: "/", label: "Today", icon: House, hint: "Your plan and progress at a glance" }] },
  {
    title: "Practise",
    items: [
      { href: "/writing", label: "Writing", icon: PenLine, hint: "Task 1 & 2 essays with feedback" },
      { href: "/speaking", label: "Speaking", icon: Mic, hint: "Answers and full mock tests" },
      { href: "/vocabulary", label: "Vocabulary", icon: BookOpen, hint: "Flashcards with spaced repetition" },
      { href: "/tests", label: "Practice tests", icon: ClipboardCheck, hint: "Log scores, convert to bands" },
    ],
  },
  {
    title: "Track",
    items: [
      { href: "/log", label: "Study log", icon: NotebookPen, hint: "Every session you study" },
      { href: "/mistakes", label: "Mistakes", icon: TriangleAlert, hint: "Patterns to fix" },
      { href: "/progress", label: "Progress", icon: ChartLine, hint: "Band trends and study time" },
    ],
  },
];
export const SETTINGS_ITEM: NavItem = { href: "/settings", label: "Settings", icon: Settings, hint: "Exam date, target, daily goal" };

