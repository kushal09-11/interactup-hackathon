import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { Badge, Button } from '../components/ui';
import { InitiativesSection } from '../components/sections/InitiativesSection';

export function InitiativesPage() {
  const [params] = useSearchParams();
  const focusId = params.get('focus');
  const [query, setQuery] = useState('');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <Badge tone="cyan">Complete Ecosystem Directory</Badge>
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
              aria-label="Search initiatives"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search AI, theatre, audits, debate..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
            />
          </div>
          <Button to="/find-your-circle" variant="outline">
            Not sure? Take Quiz <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <InitiativesSection focusedId={focusId} searchQuery={query} onClearSearch={() => setQuery('')} compactHeader />
    </div>
  );
}
