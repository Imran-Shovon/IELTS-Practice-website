import { Suspense } from "react";
import { LogOut } from "lucide-react";
import { getCurrentUser } from "@/lib/dal";
import { logout } from "@/app/actions/auth";
import { AppNav, NavLinks } from "@/components/app-nav";
import { Button } from "@/components/ui/button";

// The shell (nav) is static; anything that reads the session streams in
// behind <Suspense> (required with Cache Components).
export default function AppLayout({ children }: { children: React.ReactNode }) {
  const logoutForm = (
    <form action={logout}>
      <Button type="submit" variant="ghost" size="sm" className="w-full justify-start">
        <LogOut />
        Log out
      </Button>
    </form>
  );

  return (
    <div className="flex flex-1 flex-col md:flex-row">
      {/* Desktop sidebar */}
      <aside className="hidden w-56 shrink-0 flex-col gap-6 border-r bg-muted/30 p-4 md:flex">
        <div>
          <p className="font-semibold">IELTS Tracker</p>
          <Suspense fallback={<p className="h-4" />}>
            <UserName />
          </Suspense>
        </div>
        <Suspense fallback={<NavLinks variant="sidebar" />}>
          <AppNav variant="sidebar" />
        </Suspense>
        <div className="mt-auto">{logoutForm}</div>
      </aside>

      {/* Mobile top bar */}
      <header className="flex flex-col gap-2 border-b p-3 md:hidden">
        <div className="flex items-center justify-between">
          <p className="font-semibold">IELTS Tracker</p>
          {logoutForm}
        </div>
        <Suspense fallback={<NavLinks variant="bar" />}>
          <AppNav variant="bar" />
        </Suspense>
      </header>

      <main className="flex-1 p-4 md:p-8">
        <div className="mx-auto max-w-5xl">
          <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
        </div>
      </main>
    </div>
  );
}

async function UserName() {
  const user = await getCurrentUser();
  return <p className="truncate text-xs text-muted-foreground">{user.name}</p>;
}

function PageSkeleton() {
  return (
    <div className="animate-pulse space-y-4" aria-label="Loading">
      <div className="h-8 w-48 rounded-lg bg-muted" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="h-24 rounded-xl bg-muted" />
        ))}
      </div>
      <div className="h-40 rounded-xl bg-muted" />
    </div>
  );
}
