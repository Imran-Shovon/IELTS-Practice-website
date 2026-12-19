import { withPageSuspense } from "@/components/page-boundary";
import { notFound } from "next/navigation";
import { getCurrentUser } from "@/lib/dal";
import { getExercise } from "@/lib/exercises";
import { publicExercise } from "@/lib/practice";
import { PageHeader } from "@/components/page-header";
import { ClientOnly } from "@/components/client-only";
import { PracticeWorkspace } from "./workspace";
async function ExercisePage({ params }: { params: Promise<{ key: string }> }) {
  const user = await getCurrentUser();
  const exercise = await getExercise((await params).key, user.id);
  if (!exercise) notFound();
  return (
    <>
      <PageHeader
        title={exercise.title}
        back={{ href: "/practice", label: "All practice" }}
        description={`${exercise.minutes} minutes · ${exercise.content.questions.length} questions`}
      />
      <ClientOnly>
        <PracticeWorkspace
          exercise={publicExercise(exercise)}
          userId={user.id}
        />
      </ClientOnly>
    </>
  );
}

export default withPageSuspense(ExercisePage);
