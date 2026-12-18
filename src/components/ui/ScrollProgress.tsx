import { useEffect, useState } from 'react';

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      setProgress(total > 0 ? Math.min(100, (window.scrollY / total) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-[3px] z-[90] bg-transparent pointer-events-none no-print">
      <div
        className="h-full transition-[width] duration-75"
        style={{
          width: `${progress}%`,
          background: 'linear-gradient(90deg, #0d0d0d, #ff4b3a, #0a2bd8, #f6d400)',
        }}
      />
    </div>
  );
}
