import { useState } from 'react';
import { MapPin, ChevronLeft, ChevronRight, Image as ImageIcon, Info } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/community';
import { Badge, Button, Chip, Modal, Tilt3DCard } from '../components/ui';

const FILTERS: { id: 'all' | GalleryItem['category']; label: string }[] = [
  { id: 'all', label: 'All Moments' },
  { id: 'speaking', label: 'Speaking & Debates' },
  { id: 'immersion', label: 'Immersion & Social' },
  { id: 'projects', label: 'Live Projects' },
  { id: 'global', label: 'Global Meets' },
];

const GRADIENT_BG: Record<GalleryItem['accent'], string> = {
  violet: 'from-violet-600/35 via-indigo-900/40 to-slate-900',
  cyan: 'from-cyan-500/30 via-sky-900/40 to-slate-900',
  emerald: 'from-emerald-500/30 via-teal-900/40 to-slate-900',
  amber: 'from-amber-500/30 via-orange-900/40 to-slate-900',
  rose: 'from-rose-500/30 via-pink-900/40 to-slate-900',
};

export function GalleryPage() {
  const [filter, setFilter] = useState<'all' | GalleryItem['category']>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visible = filter === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.category === filter);
  const activeItem = activeIndex !== null ? visible[activeIndex] ?? null : null;

  const stepLightbox = (dir: -1 | 1) => {
    if (activeIndex === null || visible.length === 0) return;
    setActiveIndex((activeIndex + dir + visible.length) % visible.length);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <div className="space-y-3 max-w-3xl">
        <Badge tone="rose">
          <ImageIcon className="w-3.5 h-3.5" /> Event Gallery
        </Badge>
        <h1 className="text-3xl sm:text-5xl font-black text-[var(--text-primary)]">
          Moments Across the Ecosystem
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)]">
          Highlights across speaking circles, Turncoat debates, New Delhi immersion cohorts, Pan-India live audits, and international roundtables.
        </p>
      </div>

      <div className="p-3.5 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] flex items-start gap-2.5 text-xs text-[var(--text-muted)]">
        <Info className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
        <span>
          Program showcase cards are displayed in place of stock photography until approved official event photos are added to <code className="text-[var(--text-primary)]">public/assets/images/</code>.
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <Chip
            key={f.id}
            active={filter === f.id}
            onClick={() => {
              setFilter(f.id);
              setActiveIndex(null);
            }}
          >
            {f.label}
          </Chip>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {visible.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-2xl"
          >
            <Tilt3DCard maxTiltDeg={5} className="h-full overflow-hidden flex flex-col">
              <div className={`h-44 bg-gradient-to-br ${GRADIENT_BG[item.accent]} p-5 flex flex-col justify-between`}>
                <div className="flex items-center justify-between">
                  <Badge tone={item.accent}>{item.tag}</Badge>
                  <span className="text-3xl" aria-hidden="true">{item.icon}</span>
                </div>
                <p className="text-xs font-semibold text-slate-200 inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" /> {item.location}
                </p>
              </div>
              <div className="p-5 space-y-2 flex-1">
                <h2 className="text-lg font-bold text-[var(--text-primary)]">{item.title}</h2>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">{item.caption}</p>
              </div>
            </Tilt3DCard>
          </button>
        ))}
      </div>

      <Modal
        open={Boolean(activeItem)}
        onClose={() => setActiveIndex(null)}
        title={activeItem?.title}
        subtitle={activeItem ? `${activeItem.tag} • ${activeItem.location}` : undefined}
        maxWidth="max-w-xl"
      >
        {activeItem && (
          <div className="space-y-5">
            <div className={`h-56 rounded-2xl bg-gradient-to-br ${GRADIENT_BG[activeItem.accent]} flex items-center justify-center text-6xl`}>
              <span aria-hidden="true">{activeItem.icon}</span>
            </div>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{activeItem.caption}</p>
            <div className="flex items-center justify-between pt-2 border-t border-[var(--border-subtle)]">
              <Button variant="outline" size="sm" onClick={() => stepLightbox(-1)}>
                <ChevronLeft className="w-4 h-4" /> Previous
              </Button>
              <span className="text-xs font-semibold text-[var(--text-muted)]">
                {(activeIndex ?? 0) + 1} / {visible.length}
              </span>
              <Button variant="outline" size="sm" onClick={() => stepLightbox(1)}>
                Next <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
