import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../three/Safe3DCanvas';

export function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const reducedMotion = useReducedMotion();
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const started = useRef(false);

  useEffect(() => {
    if (reducedMotion) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const duration = 1200;
          const step = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(target * eased));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, reducedMotion]);

  const displayed = reducedMotion ? target : val;

  return (
    <span ref={ref}>
      {displayed.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}
