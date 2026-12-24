import { Suspense } from "react";
import Link from "next/link";
import { CalendarClock, LogOut } from "lucide-react";
import { getCurrentUser } from "@/lib/dal";
import { isSuperAdmin } from "@/lib/admin";
import { daysBetween, todayISO } from "@/lib/dates";
import { logout } from "@/app/actions/auth";
import {
  AdminLink,
  MobileTabLinks,
  MobileTabs,
  SettingsLink,
  SettingsLinkPlain,
  SidebarLinks,
  SidebarNav,
} from "@/components/app-nav";
import { Brand } from "@/components/brand";
import { ThemeToggle } from "@/components/theme-toggle";

// The shell is static; anything that reads the session or URL streams in
// behind <Suspense> (required with Cache Components).
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-1">
      <a
        href="#main"
        className="sr-only z-50 rounded-lg bg-primary px-3 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>

      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-svh w-64 shrink-0 flex-col border-r bg-sidebar lg:flex">
        <div className="flex flex-col gap-4 px-4 pt-5 pb-4">
          <Brand />
          <Suspense fallback={<div className="h-14 rounded-xl bg-muted" />}>
            <ExamCountdown />
          </Suspense>
        </div>
        <div className="flex-1 overflow-y-auto px-3 pb-4">
          <Suspense fallback={<SidebarLinks />}>
            <SidebarNav />
          </Suspense>
        </div>
        <div className="flex flex-col gap-2 border-t px-3 py-3">
          <Suspense fallback={null}>
            <AdminNav />
          </Suspense>
          <Suspense fallback={<SettingsLinkPlain />}>
            <SettingsLink />
          </Suspense>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar: brand on phones/tablets; account, theme and log out on the right everywhere */}
        <header className="sticky top-0 z-30 flex h-(--app-header-h) items-center justify-between gap-3 border-b bg-background/85 px-4 backdrop-blur-lg sm:px-6 lg:justify-end lg:px-10">
          <div className="lg:hidden">
            <Brand />
          </div>
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <div className="hidden sm:block lg:hidden">
              <Suspense fallback={null}>
                <ExamCountdown compact />
              </Suspense>
            </div>
            <Suspense fallback={<div className="size-8 rounded-full bg-muted" />}>
              <UserBadge />
            </Suspense>
            <ThemeToggle />
            <form action={logout}>
              <button
                type="submit"
                title="Log out"
                className="grid size-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <LogOut className="size-4" />
                <span className="sr-only">Log out</span>
              </button>
            </form>
          </div>
        </header>

        <main id="main" className="flex-1 px-4 pt-5 pb-28 sm:px-6 md:px-8 md:pt-7 lg:px-10 lg:pt-9 lg:pb-12">
          <div className="mx-auto max-w-6xl">
            <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
          </div>
        </main>
      </div>

      <Suspense fallback={<MobileTabLinks />}>
        <MobileTabs />
      </Suspense>
    </div>
  );
}

async function ExamCountdown({ compact = false }: { compact?: boolean }) {
  const user = await getCurrentUser();
  const days = user.examDate ? daysBetween(todayISO(), user.examDate) : null;
  const label =
    days == null ? "Set exam date" : days > 0 ? `${days} day${days === 1 ? "" : "s"} to go` : days === 0 ? "Exam day!" : "Exam done";

  if (compact) {
    return (
      <Link
        href="/settings"
        className="flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground"
      >
        <CalendarClock className="size-3.5" />
        {label}
      </Link>
    );
  }
  return (
    <Link
      href="/settings"
      className="flex items-center gap-3 rounded-xl bg-accent px-3 py-2.5 text-accent-foreground transition-colors hover:bg-accent/80"
    >
      <span className="grid size-9 place-items-center rounded-lg bg-card/70 text-primary">
        <CalendarClock className="size-[1.1rem]" />
      </span>
      <span className="leading-tight">
        <span className="block text-sm font-semibold">{label}</span>
        <span className="block text-xs opacity-75">
          {user.testType === "academic" ? "Academic" : "General"} · target {user.targetBand.toFixed(1)}
        </span>
      </span>
    </Link>
  );
}

async function UserBadge() {
  const user = await getCurrentUser();
  const initials = user.name
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <div className="flex min-w-0 items-center gap-2.5" title={`${user.name} · ${user.email}`}>
      <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-secondary text-xs font-semibold text-secondary-foreground">
        {initials}
      </span>
      <span className="hidden max-w-48 min-w-0 leading-tight md:block">
        <span className="block truncate text-sm font-medium">{user.name}</span>
        <span className="block truncate text-xs text-muted-foreground">{user.email}</span>
      </span>
    </div>
  );
}

function PageSkeleton() {
  return (
    <div className="animate-pulse space-y-5" aria-label="Loading">
      <div className="h-9 w-56 rounded-lg bg-muted" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="h-28 rounded-2xl bg-muted" />
        ))}
      </div>
      <div className="h-56 rounded-2xl bg-muted" />
    </div>
  );
}

async function AdminNav() {
  const user = await getCurrentUser();
  return isSuperAdmin(user.email) ? <AdminLink /> : null;
}
