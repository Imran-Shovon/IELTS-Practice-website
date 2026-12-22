import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, LogOut } from "lucide-react";
import { logout } from "@/app/actions/auth";
import { Suspense } from "react";
import { ADMIN_ITEM, NAV_GROUPS, SETTINGS_ITEM, type NavItem } from "@/lib/nav";
import { isSuperAdmin } from "@/lib/admin";
import { getCurrentUser } from "@/lib/dal";
import { PageHeader } from "@/components/page-header";
import { ThemeToggle } from "@/components/theme-toggle";

export const metadata: Metadata = { title: "More" };

/** Phone hub: every section, plus theme and log out (the sidebar covers this on desktop). */
export default function MorePage() {
  const groups = [...NAV_GROUPS.slice(1), { title: "Account", items: [SETTINGS_ITEM] }];
  return (
    <>
      <PageHeader title="Everything" description="All sections of your IELTS prep." />
      <div className="flex flex-col gap-6">
        {groups.map((g) => (
          <section key={g.title}>
            <h2 className="mb-2 px-1 text-xs font-medium tracking-wider text-muted-foreground uppercase">{g.title}</h2>
            <ul className="divide-y overflow-hidden rounded-2xl border bg-card">
              {g.items.map((item) => (
                <li key={item.href}>
                  <Row item={item} />
                </li>
              ))}
            </ul>
          </section>
        ))}
        <Suspense fallback={null}>
          <AdminSection />
        </Suspense>
        <section className="flex items-center justify-between rounded-2xl border bg-card px-4 py-3">
          <span className="text-sm font-medium">Appearance</span>
          <ThemeToggle />
        </section>
        <form action={logout}>
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-2xl border bg-card px-4 py-3 text-sm font-medium text-destructive"
          >
            <LogOut className="size-4" />
            Log out
          </button>
        </form>
      </div>
    </>
  );
}

function Row({ item: { href, label, hint, icon: Icon } }: { item: NavItem }) {
  return (
    <Link href={href} className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-muted/60">
      <span className="grid size-9 place-items-center rounded-xl bg-accent text-primary">
        <Icon className="size-[1.1rem]" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium">{label}</span>
        {hint && <span className="block truncate text-xs text-muted-foreground">{hint}</span>}
      </span>
      <ChevronRight className="size-4 text-muted-foreground" />
    </Link>
  );
}

async function AdminSection() {
  const user = await getCurrentUser();
  if (!isSuperAdmin(user.email)) return null;
  return (
    <section>
      <h2 className="mb-2 px-1 text-xs font-medium tracking-wider text-muted-foreground uppercase">Super admin</h2>
      <div className="overflow-hidden rounded-2xl border bg-card">
        <Row item={ADMIN_ITEM} />
      </div>
    </section>
  );
}
