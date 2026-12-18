import { useMemo, useState } from 'react';
import { Copy, Check, Sparkles, ThumbsUp, MessageSquare, Share2, Hash } from 'lucide-react';
import {
  ACCOMPLISHMENT_OPTIONS,
  type AccomplishmentType,
  type PostTone,
} from '../data/tools';
import { playChime } from '../utils/audio';
import { useToast } from '../context/ToastContext';
import { Badge, Button, Card, Chip, Input, Textarea } from '../components/ui';

function buildLinkedInPost(
  type: AccomplishmentType,
  win: string,
  tone: PostTone,
  selectedTags: string[]
): string {
  const cleanWin = win.trim() || 'Spoke for 30 seconds without hesitation in front of peers across India!';
  const tags = selectedTags.join(' ');

  const openers: Record<AccomplishmentType, Record<PostTone, string>> = {
    fluency: {
      authentic: `🚀 UNLOCKED: Impromptu Speaking Milestone at InteractUp!\n\nI used to feel real stage anxiety when handed a microphone. Today I had a breakthrough:\n\n👉 "${cleanWin}"\n\nWeekly 4-person fluency batches & the 30-Second Speaker Booth make public speaking approachable, zero-ego, and 100% free across every academic stream.`,
      bold: `🎙️ Most students wait until placement interviews to test their speaking clarity. I chose to train early.\n\nThis week inside InteractUp Fluency Sessions:\n👉 "${cleanWin}"\n\nSmall 4-speaker cohorts + live pace & filler-word telemetry = compounding confidence.`,
      story: `Three weeks ago, a 30-second impromptu prompt made me freeze.\n\nToday inside InteractUp:\n👉 "${cleanWin}"\n\nSurrounding yourself with peers who clap for effort—not perfection—changes everything.`,
    },
    streak: {
      authentic: `🎖️ SECURED: Verified Streak Rewards Ladder Milestone!\n\nConsistency beats raw talent. I just unlocked a verified achievement on InteractUp Streak Arena:\n\n👉 "${cleanWin}"\n\nMy favorite mechanic? Losing pauses your streak instead of wiping your progress—so you never quit practicing.`,
      bold: `📈 Proof of consistency > empty claims on a resume.\n\nJust locked a verified QR credential on the InteractUp Streak Ladder:\n👉 "${cleanWin}"\n\nPause-on-loss progression rewards showing up every week.`,
      story: `I used to quit speaking challenges after one rough round.\n\nInteractUp's Streak Arena fixed that mindset:\n👉 "${cleanWin}"\n\nWhen a community protects your rank on tough days, you keep coming back stronger.`,
    },
    casing: {
      authentic: `📊 LIVE EXECUTION: Corporate Case & Field Project Sprint!\n\nCollaborated with an interdisciplinary team at InteractUp:\n\n👉 "${cleanWin}"\n\nNo transactional networking—just structured problem-solving, audits, and real-world learning across campuses.`,
      bold: `💼 Textbooks teach frameworks. Live Projects test execution.\n\nMilestone delivered with InteractUp:\n👉 "${cleanWin}"\n\nGrateful to execute alongside builders from Engineering, Law, Management & Commerce.`,
      story: `Classroom theory looks neat on slides. Real fieldwork teaches judgment.\n\nWhat our cohort pulled off this week:\n👉 "${cleanWin}"`,
    },
    wellness: {
      authentic: `🤍 STRANGERS BECOME CIRCLE: Connect Circle Milestone\n\nWe talk endlessly about CVs, yet authentic peer support is the real edge.\n\nToday inside InteractUp Connect Circle:\n👉 "${cleanWin}"`,
      bold: `🌱 Networking shouldn't feel transactional.\n\nHighlight from Connect Circle:\n👉 "${cleanWin}"\n\nHonest conversations build sharper, healthier leaders.`,
      story: `University and early careers can feel surprisingly isolating.\n\nInside Connect Circle this weekend:\n👉 "${cleanWin}"`,
    },
    startup: {
      authentic: `🚀 PITCHED AT STARTUP LAUNCHPAD: InteractUp Hub\n\nTested an early-stage idea with zero-ego founders and operators:\n\n👉 "${cleanWin}"\n\nExcited to iterate fast with co-builders across campuses!`,
      bold: `💡 Ideas stay cheap until tested live in front of peers.\n\nMilestone at InteractUp Start-Up Group:\n👉 "${cleanWin}"`,
      story: `Every product starts as a rough note in someone's notebook.\n\nToday I put mine in front of the InteractUp founder circle:\n👉 "${cleanWin}"`,
    },
  };

  return `${openers[type][tone]}\n\nIf you're a student, professional, or founder looking to grow together—let's connect! 🤝\n\n${tags}`;
}

export function LinkedInBuilderPage() {
  const { showToast } = useToast();
  const [accomplishment, setAccomplishment] = useState<AccomplishmentType>('fluency');
  const [tone, setTone] = useState<PostTone>('authentic');
  const [authorName, setAuthorName] = useState('InteractUp Student Builder');
  const [authorHeadline, setAuthorHeadline] = useState('Upskilling in Public Speaking, Debates & Live Execution');
  const [winSentence, setWinSentence] = useState(
    'Delivered a 30-second impromptu speech at 132 WPM with zero filler words in the Speaker Booth!'
  );
  const [copied, setCopied] = useState(false);

  const activeOpt = ACCOMPLISHMENT_OPTIONS.find((o) => o.id === accomplishment) || ACCOMPLISHMENT_OPTIONS[0];
  const [selectedTags, setSelectedTags] = useState<string[]>(activeOpt.defaultHashtags);

  const handleSelectAccomplishment = (id: AccomplishmentType) => {
    setAccomplishment(id);
    const opt = ACCOMPLISHMENT_OPTIONS.find((o) => o.id === id);
    if (opt) setSelectedTags(opt.defaultHashtags);
  };

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const generatedPost = useMemo(
    () => buildLinkedInPost(accomplishment, winSentence, tone, selectedTags),
    [accomplishment, winSentence, tone, selectedTags]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedPost);
      setCopied(true);
      playChime([523.25, 659.25, 783.99, 1046.5], 0.14);
      showToast('Copied to Clipboard!', 'Ready to paste directly into LinkedIn.', 'success');
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      showToast('Copy manually', 'Select the preview text to copy.', 'warning');
    }
  };

  const initials = authorName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0].toUpperCase())
    .join('') || 'IB';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <div className="space-y-3 max-w-3xl">
        <Badge tone="cyan">Personal Branding Engine • Module 2</Badge>
        <h1 className="text-3xl sm:text-5xl font-black text-[var(--text-primary)]">
          VIRAL LINKEDIN PORTFOLIO BUILDER
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)]">
          Convert your speaking streaks, Connect Circle breakthroughs, and live project sprints into authentic LinkedIn posts with live card preview and tone controls.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls */}
        <Card className="lg:col-span-6 p-6 space-y-6">
          <div className="space-y-2.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
              1. Select Your Accomplishment
            </label>
            <div className="grid grid-cols-1 gap-2">
              {ACCOMPLISHMENT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectAccomplishment(opt.id)}
                  className={`p-3 rounded-xl border text-left text-xs sm:text-sm font-semibold transition-all flex items-center gap-2.5 cursor-pointer ${
                    accomplishment === opt.id
                      ? 'bg-violet-500/20 border-cyan-400 text-[var(--text-primary)]'
                      : 'bg-[var(--bg-subtle)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-violet-400/50'
                  }`}
                >
                  <span className="text-lg">{opt.emoji}</span>
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          <Textarea
            label="2. Describe Your Win in 1 Sentence"
            rows={3}
            value={winSentence}
            onChange={(e) => setWinSentence(e.target.value)}
            placeholder="e.g., Presented an impromptu pitch on AI & empathy to 15 peers without notes!"
          />

          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
              3. Writing Tone
            </label>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'authentic', label: 'Authentic & Humble' },
                  { id: 'bold', label: 'Bold & Analytical' },
                  { id: 'story', label: 'Storytelling' },
                ] as { id: PostTone; label: string }[]
              ).map((t) => (
                <Chip key={t.id} active={tone === t.id} onClick={() => setTone(t.id)}>
                  {t.label}
                </Chip>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
              4. Hashtag Suggestions
            </label>
            <div className="flex flex-wrap gap-1.5">
              {activeOpt.defaultHashtags.map((tag) => (
                <Chip key={tag} active={selectedTags.includes(tag)} onClick={() => toggleTag(tag)}>
                  <Hash className="w-3 h-3" />
                  {tag.replace('#', '')}
                </Chip>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[var(--border-subtle)]">
            <Input label="Display Name" value={authorName} onChange={(e) => setAuthorName(e.target.value)} />
            <Input label="Headline" value={authorHeadline} onChange={(e) => setAuthorHeadline(e.target.value)} />
          </div>
        </Card>

        {/* Live LinkedIn Card Preview */}
        <div className="lg:col-span-6 space-y-4">
          <Card className="p-6 space-y-4 bg-[var(--bg-elevated)]">
            <div className="flex items-center justify-between">
              <Badge tone="violet">
                <Sparkles className="w-3 h-3" /> Live LinkedIn Feed Preview
              </Badge>
              <span className="text-xs font-mono text-[var(--text-muted)]">{generatedPost.length} chars</span>
            </div>

            {/* Simulated LinkedIn Post Container */}
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-page)]/70 p-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 text-white font-black text-sm flex items-center justify-center shrink-0">
                  {initials}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[var(--text-primary)] truncate">{authorName}</p>
                  <p className="text-xs text-[var(--text-muted)] truncate">{authorHeadline}</p>
                  <p className="text-[10px] text-[var(--text-muted)]">Just now • 🌐 Anyone</p>
                </div>
              </div>

              <div className="whitespace-pre-wrap text-sm text-[var(--text-secondary)] leading-relaxed">
                {generatedPost}
              </div>

              <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5"><ThumbsUp className="w-3.5 h-3.5" /> Like</span>
                <span className="inline-flex items-center gap-1.5"><MessageSquare className="w-3.5 h-3.5" /> Comment</span>
                <span className="inline-flex items-center gap-1.5"><Share2 className="w-3.5 h-3.5" /> Repost</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button size="lg" onClick={handleCopy} className="flex-1">
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied! Chime Played!' : 'Copy Post Content'}
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
