export default function Loading() {
  return (
    <div
      className="animate-pulse space-y-5"
      role="status"
      aria-label="Loading page"
    >
      <div className="h-9 w-56 rounded-lg bg-muted" />
      <div className="h-64 rounded-2xl bg-muted" />
    </div>
  );
}
