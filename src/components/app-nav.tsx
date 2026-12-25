"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Ellipsis, House, Mic, PenLine } from "lucide-react";
import { ADMIN_ITEM, NAV_GROUPS, SETTINGS_ITEM, type NavItem as Item } from "@/lib/nav";
import { cn } from "@/lib/utils";

const MOBILE_TABS: Item[] = [
  { href: "/", label: "Today", icon: House },
  { href: "/writing", label: "Writing", icon: PenLine },
  { href: "/speaking", label: "Speaking", icon: Mic },
  { href: "/vocabulary", label: "Words", icon: BookOpen },
  { href: "/more", label: "More", icon: Ellipsis },
];
const MORE_ROUTES = [
  "/more",
  "/practice",
  "/grammar",
  "/translate",
  "/idioms",
  "/exam",
  "/plan",
  "/tests",
  "/log",
  "/mistakes",
  "/progress",
  "/settings",
  "/admin",
];

function matches(pathname: string | undefined, href: string) {
  if (pathname == null) return false;
  if (href === "/") return pathname === "/";
  if (href === "/more") return MORE_ROUTES.some((r) => pathname.startsWith(r));
  return pathname === href || pathname.startsWith(`${href}/`);
}

const SIDEBAR_HREFS = NAV_GROUPS.flatMap((g) => g.items.map((i) => i.href));

/** Sidebar: highlight only the most specific link (so /vocabulary/daily is not also /vocabulary). */
function sidebarMatches(pathname: string | undefined, href: string) {
  if (!matches(pathname, href)) return false;
  return !SIDEBAR_HREFS.some((h) => h.length > href.length && h.startsWith(href) && matches(pathname, h));
}

/** Sidebar navigation with the current page highlighted (reads the URL: render inside <Suspense>). */
export function SidebarNav() {
  return <SidebarLinks pathname={usePathname()} />;
}

/** Without `pathname` nothing is highlighted (used as the Suspense fallback). */
export function SidebarLinks({ pathname }: { pathname?: string }) {
  return (
    <nav aria-label="Main" className="flex flex-col gap-5">
      {NAV_GROUPS.map((group, i) => (
        <div key={i} className="flex flex-col gap-0.5">
          {group.title && (
            <p className="px-2.5 pb-1 text-[0.7rem] font-medium tracking-wider text-muted-foreground/80 uppercase">
              {group.title}
            </p>
          )}
          {group.items.map((item) => (
            <SidebarLink
              key={item.href}
              item={item}
              active={sidebarMatches(pathname, item.href)}
            />
          ))}
        </div>
      ))}
    </nav>
  );
}

/** Sidebar link to the accounts page (rendered only for the super admin). */
export function AdminLink() {
  return <SidebarLink item={ADMIN_ITEM} active={matches(usePathname(), ADMIN_ITEM.href)} />;
}

export function SettingsLink() {
  return <SettingsLinkPlain pathname={usePathname()} />;
}

export function SettingsLinkPlain({ pathname }: { pathname?: string }) {
  return (
    <SidebarLink
      item={SETTINGS_ITEM}
      active={matches(pathname, SETTINGS_ITEM.href)}
    />
  );
}

function SidebarLink({
  item: { href, label, icon: Icon },
  active,
}: {
  item: Item;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50",
        active &&
          "bg-sidebar-accent font-medium text-sidebar-accent-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
      )}
    >
      <Icon
        className={cn(
          "size-[1.1rem] shrink-0",
          active
            ? "text-primary"
            : "text-muted-foreground/80 group-hover:text-foreground",
        )}
      />
      {label}
    </Link>
  );
}

/** Bottom tab bar for phones. */
export function MobileTabs() {
  return <MobileTabLinks pathname={usePathname()} />;
}

export function MobileTabLinks({ pathname }: { pathname?: string }) {
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-40 border-t bg-card/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-lg lg:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-5">
        {MOBILE_TABS.map(({ href, label, icon: Icon }) => {
          const active = matches(pathname, href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex flex-col items-center gap-0.5 py-2 text-[0.7rem] text-muted-foreground transition-colors",
                  active && "font-medium text-primary",
                )}
              >
                <span
                  className={cn(
                    "grid h-7 w-12 place-items-center rounded-full transition-colors",
                    active && "bg-accent",
                  )}
                >
                  <Icon className="size-5" />
                </span>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
