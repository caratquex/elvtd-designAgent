import { useEffect, useState } from 'react';
import { DevBar, type SandboxRoute } from './components/DevBar';
import { Wireframe } from './routes/Wireframe';
import { DirA } from './directions/dir-a/DirA';
import { DirB } from './directions/dir-b/DirB';
import { DirC } from './directions/dir-c/DirC';
import { UiKit } from './routes/UiKit';

const VALID_ROUTES = new Set<SandboxRoute>([
  '/wireframe',
  '/dir-a',
  '/dir-b',
  '/dir-c',
  '/ui-kit',
]);

function readRouteFromUrl(): SandboxRoute {
  const path = window.location.pathname as SandboxRoute;
  if (VALID_ROUTES.has(path)) return path;
  return '/wireframe';
}

export default function App() {
  const [route, setRoute] = useState<SandboxRoute>(readRouteFromUrl);
  const [grayscale, setGrayscale] = useState(false);
  const [showRhythm, setShowRhythm] = useState(false);
  const isCleanCapture = new URLSearchParams(window.location.search).get('clean') === '1';

  useEffect(() => {
    const onPopState = () => setRoute(readRouteFromUrl());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (nextRoute: SandboxRoute) => {
    const search = window.location.search;
    window.history.pushState({}, '', `${nextRoute}${search}`);
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div className="min-h-screen">
      <main
        className={showRhythm ? 'elvtd-rhythm-overlay' : undefined}
        style={grayscale ? { filter: 'grayscale(100%)' } : undefined}
      >
        {route === '/wireframe' && <Wireframe onNavigate={navigate} />}
        {route === '/dir-a' && <DirA />}
        {route === '/dir-b' && <DirB />}
        {route === '/dir-c' && <DirC />}
        {route === '/ui-kit' && <UiKit />}
      </main>

      {!isCleanCapture && (
        <DevBar
          route={route}
          onNavigate={navigate}
          grayscale={grayscale}
          onToggleGrayscale={() => setGrayscale((v) => !v)}
          showRhythm={showRhythm}
          onToggleRhythm={() => setShowRhythm((v) => !v)}
        />
      )}
    </div>
  );
}
