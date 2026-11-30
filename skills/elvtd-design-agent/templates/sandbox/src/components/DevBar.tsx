import { useState } from 'react';
import { Contrast, Eye, EyeOff, Layers } from 'lucide-react';

export type SandboxRoute = '/wireframe' | '/dir-a' | '/dir-b' | '/dir-c' | '/ui-kit';

const ROUTES: Array<{ path: SandboxRoute; label: string }> = [
  { path: '/wireframe', label: 'Wireframe' },
  { path: '/dir-a', label: 'Dir A' },
  { path: '/dir-b', label: 'Dir B' },
  { path: '/dir-c', label: 'Dir C' },
  { path: '/ui-kit', label: 'UI Kit' },
];

interface DevBarProps {
  route: SandboxRoute;
  onNavigate: (next: SandboxRoute) => void;
  grayscale: boolean;
  onToggleGrayscale: () => void;
  showRhythm: boolean;
  onToggleRhythm: () => void;
}

export function DevBar({
  route,
  onNavigate,
  grayscale,
  onToggleGrayscale,
  showRhythm,
  onToggleRhythm,
}: DevBarProps) {
  const [hidden, setHidden] = useState(false);

  if (hidden) {
    return (
      <button
        type="button"
        data-elvtd-devbar="true"
        onClick={() => setHidden(false)}
        className="fixed bottom-4 right-4 z-50 flex items-center gap-1.5 rounded-full bg-neutral-900 px-3 py-1.5 font-mono text-xs text-neutral-100 shadow-lg hover:bg-neutral-800"
        title="Show ELVTD Sandbox Toolbar"
      >
        <Eye className="h-3.5 w-3.5" />
        ELVTD
      </button>
    );
  }

  return (
    <aside
      data-elvtd-devbar="true"
      className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-neutral-800 bg-neutral-950/95 px-2.5 py-1.5 text-neutral-100 shadow-xl backdrop-blur"
    >
      <nav aria-label="Sandbox Routes" className="flex items-center gap-1">
        {ROUTES.map((item) => {
          const active = route === item.path;
          return (
            <button
              key={item.path}
              type="button"
              onClick={() => onNavigate(item.path)}
              className={`rounded-full px-3 py-1 font-mono text-xs transition ${
                active
                  ? 'bg-neutral-100 font-medium text-neutral-950'
                  : 'text-neutral-300 hover:bg-neutral-800 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="mx-1 h-4 w-px bg-neutral-800" />

      <button
        type="button"
        onClick={onToggleGrayscale}
        aria-pressed={grayscale}
        className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-xs transition ${
          grayscale
            ? 'bg-amber-300 font-medium text-neutral-950'
            : 'text-neutral-300 hover:bg-neutral-800'
        }`}
        title="Toggle B&W luminance value inspection"
      >
        <Contrast className="h-3.5 w-3.5" />
        B&amp;W
      </button>

      <button
        type="button"
        onClick={onToggleRhythm}
        aria-pressed={showRhythm}
        className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-xs transition ${
          showRhythm
            ? 'bg-sky-300 font-medium text-neutral-950'
            : 'text-neutral-300 hover:bg-neutral-800'
        }`}
        title="Show Page Rhythm roles and layout archetypes"
      >
        <Layers className="h-3.5 w-3.5" />
        Rhythm
      </button>

      <button
        type="button"
        onClick={() => setHidden(true)}
        className="rounded-full p-1.5 text-neutral-400 hover:bg-neutral-800 hover:text-white"
        title="Hide toolbar (or append ?clean=1 for screenshots & Figma captures)"
        aria-label="Hide toolbar"
      >
        <EyeOff className="h-3.5 w-3.5" />
      </button>
    </aside>
  );
}
