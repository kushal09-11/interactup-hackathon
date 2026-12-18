import React, { useState } from 'react';
import { Brain, Clock, Users, ArrowUpRight, Plus } from 'lucide-react';
import { MIND_NUTRIENT_SPRINTS } from '../data/community';
import { Badge, Button, Card, Tilt3DCard } from '../components/ui';
import { EXTERNAL_LINKS } from '../data/home';
import { useToast } from '../context/ToastContext';

export function MindNutrientsPage() {
  const { pushToast } = useToast();
  const [topic, setTopic] = useState('');
  const [customTopics, setCustomTopics] = useState<string[]>([]);

  const handlePropose = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    setCustomTopics((prev) => [topic.trim(), ...prev]);
    setTopic('');
    pushToast('Sprint topic queued for next week’s voting!', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-3 max-w-3xl">
          <Badge tone="cyan">Mind Nutrients Hub &bull; Invite-Only (Free)</Badge>
          <h1 className="text-4xl sm:text-6xl font-extrabold uppercase tracking-[-0.04em] leading-[0.94] text-[var(--text-primary)]">
            6 frameworks in 60 minutes.
          </h1>
          <p className="text-sm sm:text-base font-medium text-[var(--text-secondary)]">
            Small pods of 6–7 analytical builders research hard-skill topics—financial valuations, AI workflows, strategy—and teach each other in crisp 10-minute sprints.
          </p>
        </div>
        <Button href={EXTERNAL_LINKS.mindNutrientsForm} target="_blank" rel="noopener noreferrer">
          Apply for Pod <ArrowUpRight className="w-4 h-4" />
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { icon: Users, label: '6–7 Builders / Pod', desc: 'Zero-jealousy intellectual circle' },
          { icon: Clock, label: '10-Min Teach Rule', desc: 'Learn fast, explain sharper' },
          { icon: Brain, label: 'Hard Skills Only', desc: 'Valuations, AI tools & strategy' },
        ].map((f) => {
          const Icon = f.icon;
          return (
            <Card key={f.label} className="p-5 flex items-center gap-4">
              <span className="p-3 rounded-2xl bg-[var(--accent-bg)] text-[var(--accent-fg)] border-[1.5px] border-[var(--ink-border)]">
                <Icon className="w-5 h-5" />
              </span>
              <div>
                <p className="text-sm font-extrabold text-[var(--text-primary)]">{f.label}</p>
                <p className="text-xs text-[var(--text-muted)]">{f.desc}</p>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {MIND_NUTRIENT_SPRINTS.map((sp) => (
          <Tilt3DCard key={sp.id} glowColor={`${sp.tile}77`} className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span
                className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-[0.14em] border-[1.5px] border-[#0d0d0d] text-[#0d0d0d]"
                style={{ backgroundColor: sp.tile }}
              >
                {sp.week}
              </span>
              <Badge tone="neutral">{sp.level}</Badge>
            </div>
            <h2 className="text-xl font-extrabold text-[var(--text-primary)] leading-snug">{sp.topic}</h2>
            <div className="pt-3 border-t-[1.5px] border-[var(--border-subtle)] flex items-center justify-between text-xs font-bold text-[var(--text-muted)]">
              <span>{sp.host}</span>
              <span>{sp.day}</span>
            </div>
          </Tilt3DCard>
        ))}
      </div>

      <Card className="p-6 space-y-4">
        <h2 className="text-lg font-extrabold uppercase tracking-tight text-[var(--text-primary)]">
          Propose a Sprint Topic
        </h2>
        <form onSubmit={handlePropose} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. How to build RAG assistants, DCF sensitivity tables..."
            className="flex-1 px-4 py-2.5 rounded-full border-[1.5px] border-[var(--ink-border)] bg-[var(--bg-elevated)] text-sm font-medium text-[var(--text-primary)] focus:outline-none"
          />
          <Button type="submit">
            <Plus className="w-4 h-4" /> Queue Topic
          </Button>
        </form>
        {customTopics.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {customTopics.map((t, i) => (
              <Badge key={i} tone="amber">
                Queued: {t}
              </Badge>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
