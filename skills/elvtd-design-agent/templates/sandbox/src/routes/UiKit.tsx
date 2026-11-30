export function UiKit() {
  return (
    <div className="mx-auto max-w-5xl space-y-12 px-6 py-16">
      <section data-rhythm="opening" data-layout="centered" className="space-y-3 border-b border-neutral-200 pb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
          Stage 7 · Extracted UI Kit
        </p>
        <h1 className="text-4xl font-semibold" style={{ fontFamily: 'var(--font-display)' }}>
          System Tokens &amp; Components
        </h1>
        <p className="max-w-2xl text-sm text-neutral-600">
          Once you select a winning Hi-Fi direction, its finalized typography ramp, OKLCH surfaces,
          gradients, buttons, cards, and interactive states are documented here.
        </p>
      </section>

      <section data-rhythm="supporting" data-layout="2-column" className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-6">
          <h2 className="font-mono text-xs uppercase tracking-wider text-neutral-500">Typography Ramp</h2>
          <div className="space-y-2">
            <div className="text-3xl font-semibold" style={{ fontFamily: 'var(--font-display)' }}>
              Display Headline (Fraunces)
            </div>
            <div className="text-base font-normal text-neutral-700">Body Regular 400 (Plus Jakarta Sans)</div>
            <div className="text-base font-medium text-neutral-800">Body Medium 500</div>
            <div className="text-base font-semibold text-neutral-900">Heading Semibold 600</div>
            <div className="text-base font-bold text-neutral-950">Heading Bold 700</div>
            <div className="font-mono text-xs text-neutral-500">Mono Metadata (IBM Plex Mono)</div>
          </div>
        </div>

        <div className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-6">
          <h2 className="font-mono text-xs uppercase tracking-wider text-neutral-500">OKLCH Surface &amp; Value Ramp</h2>
          <div className="grid grid-cols-3 gap-3 font-mono text-xs">
            <div className="rounded-lg border border-neutral-200 p-3" style={{ background: 'var(--surface-base)' }}>
              Base<br />L=0.985
            </div>
            <div className="rounded-lg border border-neutral-200 p-3" style={{ background: 'var(--surface-elevated)' }}>
              Elevated<br />L=0.955
            </div>
            <div className="rounded-lg p-3 text-neutral-100" style={{ background: 'var(--surface-contrast)' }}>
              Contrast<br />L=0.165
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
