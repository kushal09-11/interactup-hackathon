import React, { Component, Suspense, useEffect, useRef, useState, useSyncExternalStore } from 'react';

interface ErrorBoundaryProps {
  fallback: React.ReactNode;
  children: React.ReactNode;
}

class WebGLErrorBoundary extends Component<ErrorBoundaryProps, { hasError: boolean }> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function subscribeReducedMotion(cb: () => void) {
  if (typeof window === 'undefined') return () => {};
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
}

function getReducedMotionSnapshot() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribeReducedMotion, getReducedMotionSnapshot, () => false);
}

let cachedWebGLSupport: boolean | null = null;
function hasWebGLSupport(): boolean {
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    cachedWebGLSupport = Boolean(
      window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    cachedWebGLSupport = false;
  }
  return cachedWebGLSupport;
}

export function Safe3DContainer({
  children,
  fallback,
  className = '',
}: {
  children: React.ReactNode;
  fallback: React.ReactNode;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  const webglOk = hasWebGLSupport();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !webglOk || reducedMotion) return;

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => setContextLost(false);
    el.addEventListener('webglcontextlost', onContextLost, true);
    el.addEventListener('webglcontextrestored', onContextRestored, true);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) setInView(entries[0].isIntersecting);
      },
      { rootMargin: '120px' }
    );
    observer.observe(el);

    return () => {
      el.removeEventListener('webglcontextlost', onContextLost, true);
      el.removeEventListener('webglcontextrestored', onContextRestored, true);
      observer.disconnect();
    };
  }, [webglOk, reducedMotion]);

  if (reducedMotion || !webglOk || contextLost) {
    return <div className={className}>{fallback}</div>;
  }

  return (
    <div ref={containerRef} className={className}>
      {inView ? (
        <WebGLErrorBoundary fallback={fallback}>
          <Suspense fallback={fallback}>{children}</Suspense>
        </WebGLErrorBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}
