import { Suspense, type ReactNode } from "react";

/** Keep request-bound page reads inside a fresh navigation boundary. */
export function withPageSuspense<Props extends object>(
  Content: (props: Props) => Promise<ReactNode>,
) {
  return function Page(props: Props) {
    return (
      <Suspense
        fallback={
          <div
            className="animate-pulse space-y-5"
            role="status"
            aria-label="Loading page"
          >
            <div className="h-9 w-56 rounded-lg bg-muted" />
            <div className="h-64 rounded-2xl bg-muted" />
          </div>
        }
      >
        <Content {...props} />
      </Suspense>
    );
  };
}
