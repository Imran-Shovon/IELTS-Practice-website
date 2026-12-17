"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  ChartLine,
  ClipboardCheck,
  LayoutDashboard,
  Mic,
  NotebookPen,
  PenLine,
  Settings,
  TriangleAlert,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/log", label: "Study Log", icon: NotebookPen },
  { href: "/tests", label: "Practice Tests", icon: ClipboardCheck },
  { href: "/writing", label: "Writing", icon: PenLine },
  { href: "/speaking", label: "Speaking", icon: Mic },
  { href: "/vocabulary", label: "Vocabulary", icon: BookOpen },
  { href: "/mistakes", label: "Mistakes", icon: TriangleAlert },
  { href: "/progress", label: "Progress", icon: ChartLine },
  { href: "/settings", label: "Settings", icon: Settings },
] as const;

type Variant = "sidebar" | "bar";

/** Nav with the current page highlighted (reads the URL, so render inside <Suspense>). */
export function AppNav({ variant }: { variant: Variant }) {
  return <NavLinks variant={variant} pathname={usePathname()} />;
}

/** Plain nav links; without `pathname` nothing is highlighted (used as Suspense fallback). */
export function NavLinks({ variant, pathname }: { variant: Variant; pathname?: string }) {
  const isActive = (href: string) =>
    pathname != null && (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <nav
      className={cn(
        variant === "sidebar"
          ? "flex flex-col gap-0.5"
          : "flex gap-1 overflow-x-auto pb-1",
      )}
    >
      {NAV_ITEMS.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          aria-current={isActive(href) ? "page" : undefined}
          className={cn(
            "flex shrink-0 items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
            isActive(href) && "bg-muted font-medium text-foreground",
          )}
        >
          <Icon className="size-4" />
          {label}
        </Link>
      ))}
    </nav>
  );
}
