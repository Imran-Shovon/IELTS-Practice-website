import type { FeedbackShape } from "./feedback-view";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
export function AttemptComparison({
  previousText,
  previousFeedback,
  currentFeedback,
  previousAudio,
}: {
  previousText: string;
  previousFeedback: unknown;
  currentFeedback: unknown;
  previousAudio?: string;
}) {
  const previous = previousFeedback as FeedbackShape | null;
  const current = currentFeedback as FeedbackShape | null;
  const names: Record<string, string> = {
    taskResponse: "Task achievement / response",
    coherenceCohesion: "Coherence & cohesion",
    lexicalResource: "Vocabulary",
    grammaticalRange: "Grammar",
    fluencyCoherence: "Fluency & coherence",
  };
  return (
    <Card className="mb-5">
      <CardHeader>
        <CardTitle>Compare with your previous attempt</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {previousAudio && (
          <audio controls src={previousAudio} className="w-full" />
        )}
        <details>
          <summary className="cursor-pointer text-sm font-medium">
            Read your previous answer
          </summary>
          <p className="mt-3 text-sm whitespace-pre-wrap">{previousText}</p>
        </details>
        {previous?.criteria && current?.criteria ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left">
                  <th className="py-2">Criterion</th>
                  <th>Before</th>
                  <th>Now</th>
                  <th>Change</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(current.criteria).map(([key, value]) => {
                  const before = previous.criteria[key]?.band;
                  const delta = before == null ? null : value.band - before;
                  return (
                    <tr key={key} className="border-b">
                      <td className="py-2">{names[key] || key}</td>
                      <td>{before?.toFixed(1) ?? "—"}</td>
                      <td>{value.band.toFixed(1)}</td>
                      <td
                        className={
                          delta && delta > 0 ? "text-success" : undefined
                        }
                      >
                        {delta == null
                          ? "—"
                          : `${delta > 0 ? "+" : ""}${delta.toFixed(1)}`}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="mt-2 text-xs text-muted-foreground">
              AI estimates can vary. Check the actual corrections and remaining
              weaknesses too.
            </p>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            Criterion changes appear when both attempts have feedback.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
