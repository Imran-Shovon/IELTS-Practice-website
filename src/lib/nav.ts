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
  Headphones,
  Sparkles,
  CalendarDays,
  SpellCheck,
  MessageSquareQuote,
  ShieldCheck,
  Languages,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  hint?: string;
};

export const NAV_GROUPS: { title?: string; items: NavItem[] }[] = [
  {
    items: [
      {
        href: "/",
        label: "Today",
        icon: House,
        hint: "Your plan and progress at a glance",
      },
    ],
  },
  {
    title: "Practise",
    items: [
      {
        href: "/writing",
        label: "Writing",
        icon: PenLine,
        hint: "Task 1 & 2 essays with feedback",
      },
      {
        href: "/practice",
        label: "Listening & Reading",
        icon: Headphones,
        hint: "Timed exercises and answer reviews",
      },
      {
        href: "/exam",
        label: "Full mock exam",
        icon: ClipboardCheck,
        hint: "Listening, Reading and Writing together",
      },
      {
        href: "/speaking",
        label: "Speaking",
        icon: Mic,
        hint: "Answers and full mock tests",
      },
      {
        href: "/vocabulary/daily",
        label: "Daily words",
        icon: Sparkles,
        hint: "New academic words every day",
      },
      {
        href: "/grammar",
        label: "Grammar",
        icon: SpellCheck,
        hint: "Tenses and basic English, with Bangla notes",
      },
      {
        href: "/translate",
        label: "Bangla to English",
        icon: Languages,
        hint: "Translate Bangla sentences and check them",
      },
      {
        href: "/vocabulary",
        label: "Vocabulary",
        icon: BookOpen,
        hint: "Flashcards with spaced repetition",
      },
      {
        href: "/idioms",
        label: "Idioms & phrases",
        icon: MessageSquareQuote,
        hint: "400 natural idioms for a higher band",
      },
      {
        href: "/tests",
        label: "Practice tests",
        icon: ClipboardCheck,
        hint: "Log scores, convert to bands",
      },
    ],
  },
  {
    title: "Track",
    items: [
      {
        href: "/log",
        label: "Study log",
        icon: NotebookPen,
        hint: "Every session you study",
      },
      {
        href: "/plan",
        label: "Weekly plan",
        icon: CalendarDays,
        hint: "A realistic schedule and task checklist",
      },
      {
        href: "/mistakes",
        label: "Mistakes",
        icon: TriangleAlert,
        hint: "Patterns to fix",
      },
      {
        href: "/progress",
        label: "Progress",
        icon: ChartLine,
        hint: "Band trends and study time",
      },
    ],
  },
];
export const SETTINGS_ITEM: NavItem = {
  href: "/settings",
  label: "Settings",
  icon: Settings,
  hint: "Exam date, target, daily goal",
};

/** Shown only to the super admin. */
export const ADMIN_ITEM: NavItem = {
  href: "/admin",
  label: "Accounts",
  icon: ShieldCheck,
  hint: "Super admin: create and delete accounts",
};
