import { useState } from 'react';
import { Brain, Clock, Users, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { MIND_NUTRIENT_TOPICS, type MindNutrientTopic } from '../data/community';
import { EXTERNAL_LINKS } from '../data/home';
import { Badge, Button, Card, Chip } from '../components/ui';

const PILLARS: ('All' | MindNutrientTopic['pillar'])[] = [
  'All',
  'AI & Tech',
  'Finance & Valuation',
  'Business Strategy',
  'Product & Growth',
];

export function MindNutrientsPage() {
  const [pillar, setPillar] = useState<'All' | MindNutrientTopic['pillar']>('All');
  const visible = pillar === 'All' ? MIND_NUTRIENT_TOPICS : MIND_NUTRIENT_TOPICS.filter((t) => t.pillar === pillar);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <Card className="p-7 sm:p-10 bg-gradient-to-br from-cyan-500/15 via-[var(--bg-glass)] to-violet-600/15">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <Badge tone="cyan">
              <Brain className="w-3.5 h-3.5" /> Invite-Only Peer Learning • Free
            </Badge>
            <h1 className="text-3xl sm:text-5xl font-black text-[var(--text-primary)] leading-tight">
              Mind Nutrients Hub
            </h1>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl leading-relaxed">
              Small circles of 6–7 curious builders meet for 1 hour weekly. Each member studies one sharp concept—financial valuations, AI workflows, or business strategy—and teaches it in a crisp 10-minute sprint.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button href={EXTERNAL_LINKS.mindNutrientsForm} target="_blank" rel="noopener noreferrer" size="lg">
                Apply for Invite <ArrowUpRight className="w-4 h-4" />
              </Button>
              <Button to="/find-your-circle" variant="outline" size="lg">
                Take Matchmaker Quiz
              </Button>
            </div>
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-center">
              <Users className="w-5 h-5 text-cyan-500 mx-auto" />
              <p className="text-xl font-black text-[var(--text-primary)] mt-1">6–7</p>
              <p className="text-[11px] text-[var(--text-muted)]">Builders / Circle</p>
            </div>
            <div className="p-4 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-center">
              <Clock className="w-5 h-5 text-violet-500 mx-auto" />
              <p className="text-xl font-black text-[var(--text-primary)] mt-1">10 min</p>
              <p className="text-[11px] text-[var(--text-muted)]">Per Teaching Sprint</p>
            </div>
            <div className="col-span-2 p-4 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-center">
              <p className="text-xs font-bold text-[var(--text-primary)]">6 High-Density Frameworks / Week</p>
              <p className="text-[11px] text-[var(--text-muted)] mt-0.5">No passive lectures • Peer Q&amp;A</p>
            </div>
          </div>
        </div>
      </Card>

      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-[var(--text-primary)]">Sample Sprint Topic Library</h2>
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">Representative 10-minute topics explored inside peer circles.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {PILLARS.map((p) => (
              <Chip key={p} active={pillar === p} onClick={() => setPillar(p)}>
                {p}
              </Chip>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((topic) => (
            <Card key={topic.id} hover className="flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <Badge tone="violet">{topic.pillar}</Badge>
                  <span className="text-[11px] font-semibold text-[var(--text-muted)]">{topic.durationMin} min</span>
                </div>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">{topic.title}</h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">{topic.summary}</p>
              </div>
              <p className="pt-3 border-t border-[var(--border-subtle)] text-xs text-emerald-600 dark:text-emerald-400 flex items-start gap-2 font-medium">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>Takeaway: {topic.takeaway}</span>
              </p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
