import { PageHeader } from "@/components/page-header";
import { ExerciseForm } from "./form";
export const metadata = { title: "Add practice material" };
export default function NewExercisePage() {
  return (
    <>
      <PageHeader
        title="Add practice material"
        description="Keep your own Reading passage or Listening instructions, answer key, and explanations together."
        back={{ href: "/practice", label: "Practice" }}
      />
      <ExerciseForm />
    </>
  );
}
