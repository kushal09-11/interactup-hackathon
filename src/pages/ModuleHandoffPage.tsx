import { Layers, ArrowLeft, Sparkles } from 'lucide-react';
import { MEMBER2_STUB_ROUTES } from '../data/navigation';
import { Badge, Button, Card } from '../components/ui';

export function ModuleHandoffPage({ routePath }: { routePath: string }) {
  const info = MEMBER2_STUB_ROUTES.find((r) => r.to === routePath);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Card className="p-8 sm:p-10 text-center space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-violet-500/15 border border-violet-500/35 flex items-center justify-center mx-auto">
          <Layers className="w-7 h-7 text-violet-400" />
        </div>
        <Badge tone="violet">
          {info ? `${info.module} • Member 2 (Teammate) Scope` : 'Member 2 Scope'}
        </Badge>
        <h1 className="text-2xl sm:text-3xl font-black text-[var(--text-primary)]">
          {info ? info.label : 'Community Hub & Portal Module'}
        </h1>
        <p className="text-sm text-[var(--text-secondary)] max-w-lg mx-auto leading-relaxed">
          {info
            ? info.description
            : 'This route belongs to Modules 4 & 5, reserved for your teammate to implement with Firebase Firestore & Auth using the shared UI kit.'}
        </p>

        <div className="p-4 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs text-[var(--text-muted)] max-w-md mx-auto">
          Member 1 Modules (M1 Brand Shell &amp; Home, M2 Skill Tools Studio, M3 Partnerships &amp; Immersion) are fully live and ready.
        </div>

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
