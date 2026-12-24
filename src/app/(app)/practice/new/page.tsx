import { PageHeader } from "@/components/page-header";
import { ExerciseForm } from "./form";
export const metadata = { title: "Add practice material" };
export default function NewExercisePage() {
  return (
    <>
      <PageHeader
        title="Add practice material"
        description="Turn a passage or recording from your book into a timed, auto-marked practice."
        back={{ href: "/practice", label: "Practice" }}
      />
      <ExerciseForm />
    </>
  );
}
