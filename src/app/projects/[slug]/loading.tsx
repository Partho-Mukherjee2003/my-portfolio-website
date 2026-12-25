export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--bg)] transition-colors duration-200">
      <div
        role="status"
        aria-label="Loading"
        className="h-12 w-12 animate-spin rounded-full border-4 border-[var(--border)] border-t-[var(--accent)]"
      />
    </div>
  );
}
