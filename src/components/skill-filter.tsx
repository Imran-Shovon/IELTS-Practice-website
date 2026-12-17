import Link from "next/link";
import { cn } from "@/lib/utils";

/** Row of filter pills that set ?skill=… on the given path. */
export function SkillFilter({
  basePath,
  options,
  active,
  param = "skill",
}: {
  basePath: string;
  param?: string;
  options: readonly { value: string; label: string }[];
  active: string | undefined;
}) {
  const all = [{ value: "", label: "All" }, ...options];
  return (
    <div className="flex flex-wrap gap-1.5">
      {all.map((o) => {
        const isActive = (active ?? "") === o.value;
        return (
          <Link
            key={o.value || "all"}
            href={o.value ? `${basePath}?${param}=${encodeURIComponent(o.value)}` : basePath}
            aria-current={isActive ? "true" : undefined}
            className={cn(
              "rounded-full border px-3 py-1 text-xs transition-colors hover:bg-muted",
              isActive && "border-foreground bg-foreground text-background hover:bg-foreground",
            )}
          >
            {o.label}
          </Link>
        );
      })}
    </div>
  );
}
