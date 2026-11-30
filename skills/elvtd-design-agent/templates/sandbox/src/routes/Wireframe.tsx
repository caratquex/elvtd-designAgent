import type { SandboxRoute } from '../components/DevBar';

interface WireframeProps {
  onNavigate: (next: SandboxRoute) => void;
}

export function Wireframe({ onNavigate }: WireframeProps) {
  return (
    <div className="bg-neutral-50 text-neutral-900">
      <section
        data-rhythm="opening"
        data-layout="split-screen"
        className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-12 md:items-center"
      >
        <div className="space-y-5 md:col-span-6">
          <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
            Stage 3 · Grayscale Wireframe
          </p>
          <h1
            className="text-4xl font-semibold tracking-tight md:text-5xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Lock the Page Rhythm before exploring Hi-Fi.
          </h1>
          <p className="max-w-lg text-base leading-relaxed text-neutral-600">
            Verify section weight, layout archetype variety, and information hierarchy in neutral
            grayscale first—then branch straight into three finished Hi-Fi directions.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('/dir-a')}
              className="rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-medium text-neutral-50 hover:bg-neutral-800"
            >
              Inspect Direction A
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/ui-kit')}
              className="rounded-lg border border-neutral-300 px-5 py-2.5 text-sm font-medium text-neutral-800 hover:bg-neutral-100"
            >
              View UI Kit Slot
            </button>
          </div>
        </div>
        <div className="aspect-[4/3] rounded-2xl border border-neutral-300 bg-neutral-200/70 p-6 md:col-span-6">
          <div className="flex h-full flex-col justify-between rounded-xl border border-dashed border-neutral-400 bg-neutral-100 p-5">
            <span className="font-mono text-xs text-neutral-500">PRIMARY VISUAL / PRODUCT FRAME</span>
            <div className="space-y-2">
              <div className="h-3 w-2/3 rounded bg-neutral-300" />
              <div className="h-3 w-1/2 rounded bg-neutral-300" />
            </div>
          </div>
        </div>
      </section>

      <section
        data-rhythm="contrast-break"
        data-layout="ticker-strip"
        className="border-y border-neutral-200 bg-neutral-900 py-8 text-neutral-100"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 font-mono text-xs md:grid-cols-4">
          <div>01 · OPENING (SPLIT)</div>
          <div>02 · CONTRAST BREAK (STRIP)</div>
          <div>03 · FOCAL (BENTO)</div>
          <div>04 · SUPPORTING (F-SHAPE)</div>
        </div>
      </section>

      <section
        data-rhythm="focal"
        data-layout="bento"
        className="mx-auto max-w-6xl px-6 py-20"
      >
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-2xl font-semibold">Core Focal Showcase</h2>
          <span className="font-mono text-xs text-neutral-500">ROLE: FOCAL · LAYOUT: BENTO</span>
        </div>
        <div className="grid gap-4 md:grid-cols-12">
          <div className="h-64 rounded-2xl border border-neutral-300 bg-neutral-200/70 p-6 md:col-span-7">
            <span className="font-mono text-xs text-neutral-600">Primary Interactive Tile</span>
          </div>
          <div className="h-64 rounded-2xl border border-neutral-300 bg-neutral-100 p-6 md:col-span-5">
            <span className="font-mono text-xs text-neutral-600">Secondary Proof Tile</span>
          </div>
        </div>
      </section>

      <section
        data-rhythm="supporting"
        data-layout="f-shape"
        className="border-t border-neutral-200 bg-neutral-100/70 py-20"
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="text-2xl font-semibold">Structured Details</h2>
            <p className="mt-2 text-sm text-neutral-600">
              Left anchor column paired with scannable specification rows.
            </p>
          </div>
          <div className="space-y-4 md:col-span-8">
            <div className="rounded-xl border border-neutral-300 bg-white p-5">
              <div className="font-medium">01 · Dual-Track References</div>
              <p className="mt-1 text-sm text-neutral-600">Separate visual aesthetic DNA from structural UX ergonomics.</p>
            </div>
            <div className="rounded-xl border border-neutral-300 bg-white p-5">
              <div className="font-medium">02 · Locked Pre-Build Tokens</div>
              <p className="mt-1 text-sm text-neutral-600">Validate typography weights and OKLCH value contrast upfront.</p>
            </div>
          </div>
        </div>
      </section>

      <section
        data-rhythm="closer"
        data-layout="centered"
        className="mx-auto max-w-3xl px-6 py-24 text-center"
      >
        <h2 className="text-3xl font-semibold" style={{ fontFamily: 'var(--font-display)' }}>
          Ready to branch into 3 parallel Hi-Fi directions.
        </h2>
        <p className="mt-3 text-sm text-neutral-600">
          Use the bottom bar to inspect B&amp;W value contrast and switch between directions.
        </p>
      </section>
    </div>
  );
}
