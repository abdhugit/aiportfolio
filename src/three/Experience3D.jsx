import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import ErrorBoundary from '../components/ErrorBoundary';
import CameraSetup from './CameraSetup';
import DeveloperDesk from './DeveloperDesk';
import Lighting from './Lighting';

/**
 * Lazy-loaded 3D Hero Canvas.
 * - Responsive container height across mobile, tablet, and desktop
 * - Caps DPR at [1, 1.5] for crispness without excess GPU load
 * - Pauses rendering when scrolled off-screen via IntersectionObserver
 * - Respects prefers-reduced-motion (renders static frame via frameloop="demand")
 */
function Experience3D({ useCustomModel = false, onModelError, fallback }) {
  const containerRef = useRef(null);
  const [isInView, setIsInView] = useState(true);
  const [isModelReady, setIsModelReady] = useState(false);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  // Listen for OS/browser reduced-motion changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    function handleChange(event) {
      setPrefersReducedMotion(event.matches);
    }

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Pause rendering when the hero canvas is scrolled out of view
  useEffect(() => {
    const element = containerRef.current;
    if (!element || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // Choose frameloop: pause off-screen, static frame for reduced-motion, smooth loop otherwise
  const frameloop = !isInView
    ? 'never'
    : prefersReducedMotion
      ? 'demand'
      : 'always';

  return (
    <ErrorBoundary onError={onModelError} fallback={fallback}>
      <div
        ref={containerRef}
        className="relative h-[280px] w-full overflow-hidden rounded-2xl border border-border-subtle bg-bg-secondary shadow-lg shadow-black/30 sm:h-[340px] md:h-[380px] lg:h-auto lg:aspect-[4/3] touch-pan-y"
        aria-label="Interactive 3D developer workstation"
      >
        {/* Subtle ambient corner glow behind the 3D scene */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-accent/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-accent-secondary/10 blur-3xl"
        />

        {!isModelReady && (
          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-bg-secondary/80 text-xs font-medium text-text-muted">
            Loading 3D workstation...
          </div>
        )}

        <Canvas
          dpr={[1, 1.5]}
          frameloop={frameloop}
          camera={{ position: [0.3, 1.15, 3.85], fov: 40, near: 0.1, far: 50 }}
          gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener(
              'webglcontextlost',
              (event) => {
                event.preventDefault();
                if (onModelError) onModelError(new Error('WebGL context lost'));
              },
              false
            );
          }}
        >
          <Lighting />
          <CameraSetup allowInteraction={!prefersReducedMotion} />
          <Suspense fallback={null}>
            <ModelReadyNotifier onReady={() => setIsModelReady(true)}>
              <DeveloperDesk
                useCustomModel={useCustomModel}
                reducedMotion={prefersReducedMotion}
              />
            </ModelReadyNotifier>
          </Suspense>
        </Canvas>

        {/* Subtle interaction hint */}
        <p className="pointer-events-none absolute bottom-2.5 right-3 z-10 rounded-full border border-border-subtle/80 bg-bg-primary/70 px-2.5 py-0.5 text-[11px] text-text-muted backdrop-blur-sm">
          Drag to rotate
        </p>
      </div>
    </ErrorBoundary>
  );
}

// Notifies Experience3D once Suspense resolves DeveloperDesk inside Canvas
function ModelReadyNotifier({ onReady, children }) {
  useEffect(() => {
    onReady();
  }, [onReady]);

  return children;
}

export default Experience3D;
