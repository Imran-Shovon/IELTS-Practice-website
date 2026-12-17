import type { Skill } from "@/db/schema";
import { SKILL_COLORS, SKILL_LABELS } from "@/lib/skills";

export function SkillChip({ skill }: { skill: Skill }) {
  return (
    <span className="inline-flex w-fit items-center gap-1.5 rounded-md bg-muted px-1.5 py-0.5 text-xs font-medium">
      <span
        aria-hidden
        className="size-2 rounded-full"
        style={{ backgroundColor: SKILL_COLORS[skill] }}
      />
      {SKILL_LABELS[skill]}
    </span>
  );
}
