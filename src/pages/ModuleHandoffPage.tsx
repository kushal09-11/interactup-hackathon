import { Layers, ArrowLeft, Sparkles } from 'lucide-react';
import { NAV_GROUPS, PORTAL_NAV_ITEMS } from '../data/navigation';
import { Badge, Button, Card } from '../components/ui';

const ALL_ITEMS = [...NAV_GROUPS.flatMap((g) => g.items), ...PORTAL_NAV_ITEMS];

export function ModuleHandoffPage({ routePath }: { routePath: string }) {
  const info = ALL_ITEMS.find((r) => r.to === routePath);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Card className="p-8 sm:p-10 text-center space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-violet-500/15 border border-violet-500/35 flex items-center justify-center mx-auto">
          <Layers className="w-7 h-7 text-violet-500" />
        </div>
        <Badge tone="violet">InteractUp Ecosystem</Badge>
        <h1 className="text-2xl sm:text-3xl font-black text-[var(--text-primary)]">
          {info ? info.label : 'Community Hub & Portal'}
        </h1>
        <p className="text-sm text-[var(--text-secondary)] max-w-lg mx-auto leading-relaxed">
          {info
            ? info.description
            : 'Explore all live InteractUp speaking tools, community hubs, and partnership journeys from the navigation menu.'}
        </p>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Button to="/" variant="outline">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Button>
          <Button to="/speak-booth">
            <Sparkles className="w-4 h-4" /> Try 30s Speaker Booth
          </Button>
        </div>
      </Card>
    </div>
  );
}
