import { withPageSuspense } from "@/components/page-boundary";
import Link from "next/link";
import { and, asc, eq, gte, lte } from "drizzle-orm";
import { db } from "@/db";
import { planTasks } from "@/db/schema";
import { getCurrentUser } from "@/lib/dal";
import { addDays, formatDate, todayISO } from "@/lib/dates";
import { updatePlanTask } from "@/app/actions/plan";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PlanForm } from "./plan-form";
export const metadata = { title: "Weekly plan" };
async function PlanPage() {
  const user = await getCurrentUser();
  const today = todayISO();
  const days = Array.from({ length: 7 }, (_, i) => ({
    date: addDays(today, i),
    label: formatDate(addDays(today, i)),
  }));
  const tasks = await db
    .select()
    .from(planTasks)
    .where(
      and(
        eq(planTasks.userId, user.id),
        gte(planTasks.date, today),
        lte(planTasks.date, addDays(today, 6)),
      ),
    )
    .orderBy(asc(planTasks.date), asc(planTasks.id));
  return (
    <>
      <PageHeader
        title="Your weekly plan"
        description={`A practical schedule based on recent full-test results, recurring mistakes, and your time.${user.examDate ? ` Exam: ${formatDate(user.examDate)}.` : " Set your exam date in Settings to adjust the pacing."}`}
      />
      <PlanForm days={days} dailyGoal={user.dailyGoalMinutes} />
      <div className="mt-6 space-y-6">
        {days.map((day) => {
          const list = tasks.filter((t) => t.date === day.date);
          if (!list.length) return null;
          return (
            <section key={day.date}>
              <h2 className="mb-3 font-semibold">
                {day.label} ·{" "}
                {list.filter((t) => t.done).reduce((n, t) => n + t.minutes, 0)}/
                {list.reduce((n, t) => n + t.minutes, 0)} min completed
              </h2>
              <div className="space-y-2">
                {list.map((task) => (
                  <form
                    key={task.id}
                    action={updatePlanTask.bind(null, task.id)}
                    className="flex flex-wrap items-center gap-3 rounded-xl border bg-card p-4"
                  >
                    <label className="flex min-w-0 flex-1 items-center gap-3 text-sm">
                      <input
                        type="checkbox"
                        name="done"
                        defaultChecked={task.done}
                        className="size-4 accent-primary"
                      />
                      <span
                        className={
                          task.done ? "line-through text-muted-foreground" : ""
                        }
                      >
                        {task.title}
                      </span>
                    </label>
                    <Input
                      name="minutes"
                      type="number"
                      min={1}
                      max={720}
                      defaultValue={task.minutes}
                      className="w-20"
                      aria-label="Planned minutes"
                    />
                    <span className="text-xs text-muted-foreground">min</span>
                    <Button type="submit" size="sm" variant="outline">
                      Save
                    </Button>
                    <Link
                      href={task.href}
                      className="text-sm text-primary underline"
                    >
                      Practise
                    </Link>
                  </form>
                ))}
              </div>
            </section>
          );
        })}
        {!tasks.length && (
          <p className="text-sm text-muted-foreground">
            Generate a plan to start. Completing a task does not duplicate time
            already recorded by practice sessions.
          </p>
        )}
      </div>
    </>
  );
}

export default withPageSuspense(PlanPage);
