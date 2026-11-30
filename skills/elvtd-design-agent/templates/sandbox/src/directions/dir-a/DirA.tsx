export function DirA() {
  return (
    <div className="bg-[oklch(0.985_0.004_85)] text-[oklch(0.18_0.015_255)]">
      <section
        data-rhythm="opening"
        data-layout="centered"
        className="mx-auto max-w-4xl px-6 py-24 text-center"
      >
        <p className="font-mono text-xs uppercase tracking-widest text-[oklch(0.46_0.012_255)]">
          Direction A Slot
        </p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
          Direction A will be built here in parallel.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-[oklch(0.46_0.012_255)]">
          Assigned to an isolated builder subagent with a distinct aesthetic direction, palette, and layout cadence.
        </p>
      </section>
    </div>
  );
}
