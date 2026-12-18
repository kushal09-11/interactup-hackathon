import { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { INITIATIVES, INITIATIVE_FILTERS, type InitiativeCategory } from '../data/initiatives';
import { Badge, Button, Chip, Tilt3DCard } from '../components/ui';
import { InitiativesSection } from '../components/sections/InitiativesSection';

export function InitiativesPage() {
  const [params] = useSearchParams();
  const focusId = params.get('focus');
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<'all' | InitiativeCategory>('all');

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q && cat === 'all') return null;
    return INITIATIVES.filter((item) => {
      const matchCat = cat === 'all' || item.category === cat;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.audience.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [query, cat]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <Badge tone="cyan">Module 1 • Complete Directory</Badge>
          <h1 className="text-3xl sm:text-5xl font-black text-[var(--text-primary)]">
            All 13 InteractUp Initiatives
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Explore every speaking circle, hard-skill cohort, live project track, startup syndicate, and global delegation under one roof.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          <div className="relative flex-1 sm:w-72">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search AI, theatre, audits, debate..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-cyan-400"
            />
          </div>
          <Button to="/find-your-circle" variant="outline">
            Not sure? Take Quiz <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {searchResults ? (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {INITIATIVE_FILTERS.map((f) => (
              <Chip key={f.id} active={cat === f.id} onClick={() => setCat(f.id)}>
                {f.emoji} {f.label}
              </Chip>
            ))}
          </div>

          {searchResults.length === 0 ? (
            <div className="glass-panel rounded-2xl p-10 text-center space-y-3">
              <p className="text-base font-bold text-[var(--text-primary)]">No initiatives matched &ldquo;{query}&rdquo;</p>
              <Button variant="outline" onClick={() => { setQuery(''); setCat('all'); }}>
                Clear Search
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {searchResults.map((item) => (
                <Tilt3DCard key={item.id} className="p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-2xl">{item.icon}</span>
                      <Badge tone={item.accent}>{item.cost}</Badge>
                    </div>
                    <h3 className="text-lg font-bold text-[var(--text-primary)]">{item.name}</h3>
                    <p className="text-xs font-semibold text-cyan-400">{item.subtitle}</p>
                    <p className="text-sm text-[var(--text-secondary)]">{item.description}</p>
                  </div>
                  {item.applyUrl.startsWith('/') ? (
                    <Link to={item.applyUrl} className="text-xs font-bold text-violet-400 hover:underline">
                      Open Dedicated Page →
                    </Link>
                  ) : (
                    <a
                      href={item.applyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-emerald-400 hover:underline"
                    >
                      Join / Apply Now →
                    </a>
                  )}
                </Tilt3DCard>
              ))}
            </div>
          )}
        </div>
      ) : (
        <InitiativesSection focusedId={focusId} compactHeader />
      )}
    </div>
  );
}
