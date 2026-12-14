export default function CapsuleLoading() {
  return (
    <div className="capsule-theme warm-cream flex min-h-screen items-center justify-center bg-[var(--capsule-bg)]">
      <div className="h-10 w-10 animate-pulse rounded-full border-2 border-[var(--capsule-border)] border-t-[var(--capsule-accent)]" />
    </div>
  );
}