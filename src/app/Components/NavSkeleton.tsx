export default function NavSkeleton() {
  return (
    <header className="sticky top-0 z-50 flex h-16 w-full items-center justify-between border-b border-[var(--border)] bg-[var(--bg)] px-4 backdrop-blur-md sm:px-8">
      {/* Logo placeholder */}
      <div className="flex items-center gap-2">
        <div className="h-7 w-28 animate-pulse rounded-lg bg-[var(--accent)] opacity-30" />
      </div>

      {/* Desktop navigation links placeholder */}
      <div className="hidden items-center gap-8 md:flex">
        <div className="h-4 w-16 animate-pulse rounded bg-[var(--border)]" />
        <div className="h-4 w-20 animate-pulse rounded bg-[var(--border)]" />
        <div className="h-4 w-20 animate-pulse rounded bg-[var(--border)]" />
        <div className="h-4 w-16 animate-pulse rounded bg-[var(--border)]" />
      </div>

      {/* Resume button placeholder */}
      <div className="flex items-center gap-3">
        <div className="h-9 w-24 animate-pulse rounded-full bg-[var(--accent)] opacity-30" />
      </div>
    </header>
  );
}
