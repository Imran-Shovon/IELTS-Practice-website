import Link from "next/link";
import { cn } from "@/lib/utils";

/** App logo: a band-score "7" badge plus wordmark. */
export function Brand({ className, href = "/" }: { className?: string; href?: string }) {
  return (
    <Link href={href} className={cn("flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50", className)}>
      <span
        aria-hidden
        className="grid size-8 place-items-center rounded-[10px] bg-gradient-to-br from-[oklch(0.55_0.2_280)] to-[oklch(0.45_0.2_300)] text-sm font-bold text-white shadow-sm shadow-[oklch(0.52_0.2_280)]/30"
      >
        7
      </span>
      <span className="leading-tight">
        <span className="block text-[0.95rem] font-semibold tracking-tight">IELTS Prep</span>
        <span className="block text-[0.7rem] text-muted-foreground">Plan · Practise · Track</span>
      </span>
    </Link>
  );
}
