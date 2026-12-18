import { useMemo, useState } from 'react';
import { Maximize2, MapPin, Calendar } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/community';
import { Badge, Chip, Modal } from '../components/ui';

const FILTERS = ['All', 'Talks', 'Battles', 'Videos', 'Workshops'] as const;

export function GalleryPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const [active, setActive] = useState<GalleryItem | null>(null);

  const items = useMemo(
    () => (filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.category === filter)),
    [filter]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="space-y-3 max-w-3xl">
        <Badge tone="cyan">Event Gallery &bull; Highlights Archive</Badge>
        <h1 className="text-4xl sm:text-6xl font-extrabold uppercase tracking-[-0.04em] leading-[0.94] text-[var(--text-primary)]">
          Moments from every stage.
        </h1>
        <p className="text-sm sm:text-base font-medium text-[var(--text-secondary)]">
          Filter across Talks, Turncoat Battles, Viral Video Reels, and Workshops. Click any tile to open the spotlight viewer.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <Chip key={f} active={filter === f} onClick={() => setFilter(f)}>
            {f}
          </Chip>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(item)}
            className={`group text-left rounded-3xl overflow-hidden border-[1.5px] border-[#0d0d0d] shadow-[6px_6px_0px_var(--ink-shadow)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[10px_10px_0px_var(--ink-shadow)] cursor-pointer flex flex-col justify-between p-6 text-[#0d0d0d] ${
              idx === 0 || idx === 5 ? 'sm:col-span-2 min-h-[260px]' : 'min-h-[240px]'
            }`}
            style={{
              background: `linear-gradient(145deg, ${item.tile} 0%, ${item.tile}dd 65%, rgba(255,255,255,0.45) 100%)`,
            }}
          >
            <div className="flex items-start justify-between w-full">
              <span
                className="text-5xl transition-transform duration-500 group-hover:scale-115 group-hover:-rotate-6"
                style={{ filter: 'drop-shadow(0 14px 18px rgba(0,0,0,0.28))' }}
              >
                {item.icon}
              </span>
              <span className="p-2 rounded-full bg-[#0d0d0d]/15 border border-[#0d0d0d]/30 group-hover:bg-[#0d0d0d] group-hover:text-[#f6d400] transition-colors">
                <Maximize2 className="w-3.5 h-3.5" />
              </span>
            </div>

            <div className="space-y-1.5 mt-6">
              <span className="inline-block text-[10px] font-extrabold uppercase tracking-[0.16em] px-2.5 py-0.5 rounded-full bg-[#0d0d0d] text-[#f6d400]">
                {item.category} &bull; {item.highlightMetric}
              </span>
              <h2 className="text-xl font-extrabold tracking-tight leading-tight">{item.title}</h2>
              <p className="text-xs font-semibold opacity-80 line-clamp-2">{item.caption}</p>
            </div>
          </button>
        ))}
      </div>

      <Modal
        open={Boolean(active)}
        onClose={() => setActive(null)}
        title={active?.title || ''}
        subtitle={active ? `${active.category} • ${active.campus}` : ''}
        maxWidth="max-w-xl"
      >
        {active && (
          <div className="space-y-5">
            <div
              className="h-56 rounded-2xl border-[1.5px] border-[#0d0d0d] flex items-center justify-center relative overflow-hidden shadow-inner"
              style={{
                background: `radial-gradient(circle at 30% 25%, rgba(255,255,255,0.65), ${active.tile} 65%)`,
              }}
            >
              <span
                className="text-8xl"
                style={{ filter: 'drop-shadow(0 24px 28px rgba(0,0,0,0.34))' }}
              >
                {active.icon}
              </span>
              <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-[#0d0d0d] text-[#f6d400] text-[10px] font-extrabold uppercase tracking-widest">
                {active.highlightMetric}
              </span>
            </div>
            <p className="text-sm font-medium text-[var(--text-secondary)] leading-relaxed">
              {active.caption}
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-bold text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" /> {active.campus}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" /> {active.date}
              </span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
