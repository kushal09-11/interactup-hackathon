import { Badge, Button, Card } from '../components/ui';
import { FaqSection } from '../components/sections/FaqSection';

export function FaqPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <Badge tone="violet">Module 1 • Public Speaking Guide</Badge>
        <h1 className="text-3xl sm:text-5xl font-black text-[var(--text-primary)]">
          Public Speaking Guide &amp; FAQ
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)]">
          Everything you need to start conquering stage fear, join 4-person fluency micro-batches, or partner with InteractUp.
        </p>
      </div>

      {/* 3-Step Quick Onboarding */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            step: 'Step 01',
            title: 'Test in the 30s Booth',
            desc: 'Speak on a random prompt and inspect your pace, filler words, and topic relevance privately.',
            to: '/speak-booth',
            cta: 'Open Speaker Booth',
          },
          {
            step: 'Step 02',
            title: 'Find Your Circle',
            desc: 'Take the 3-question quiz to match with Fluency Batches, Theatre Group, or Connect Circle.',
            to: '/find-your-circle',
            cta: 'Take Matchmaker Quiz',
          },
          {
            step: 'Step 03',
            title: 'Climb the Streak Ladder',
            desc: 'Win weekly debates to earn verified QR certificates—losing only pauses, never resets.',
            to: '/streak-arena',
            cta: 'Explore Streak Arena',
          },
        ].map((item) => (
          <Card key={item.step} hover className="flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">{item.step}</span>
              <h3 className="text-lg font-bold text-[var(--text-primary)]">{item.title}</h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">{item.desc}</p>
            </div>
            <Button to={item.to} variant="outline" size="sm">
              {item.cta}
            </Button>
          </Card>
        ))}
      </div>

      <FaqSection compactHeader />
    </div>
  );
}
