import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, ArrowRight, MessageCircle, Send } from 'lucide-react';
import { PARTNER_PATHS } from '../data/partnerships';
import { useToast } from '../context/ToastContext';
import { Badge, Button, Card, Chip, Input, Textarea } from '../components/ui';
import { playChime } from '../utils/audio';

const INQUIRIES_KEY = 'interactup_inquiries_v1';

interface StoredInquiry {
  id: string;
  type: string;
  needs: string[];
  cohortSize: string;
  preferredMonth: string;
  organisation: string;
  contactName: string;
  email: string;
  phone: string;
  notes: string;
  status: 'new';
  createdAt: string;
}

export function PartnerPage() {
  const [params] = useSearchParams();
  const initialType = params.get('type') || 'college';
  const { showToast } = useToast();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [partnerType, setPartnerType] = useState<string>(
    PARTNER_PATHS.some((p) => p.id === initialType) ? initialType : 'college'
  );
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>([]);
  const [cohortSize, setCohortSize] = useState('30–60 Students / Campus Hub');
  const [preferredMonth, setPreferredMonth] = useState('Next Month');
  const [organisation, setOrganisation] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<StoredInquiry | null>(null);

  const activePath = PARTNER_PATHS.find((p) => p.id === partnerType) || PARTNER_PATHS[0];

  const toggleNeed = (need: string) => {
    setSelectedNeeds((prev) =>
      prev.includes(need) ? prev.filter((n) => n !== need) : [...prev, need]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!organisation.trim() || !contactName.trim() || !phone.trim()) {
      setError('Please fill in Organisation Name, Contact Person, and Phone / WhatsApp number.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');

    const record: StoredInquiry = {
      id: `INQ-${Date.now().toString().slice(-6)}`,
      type: activePath.title,
      needs: selectedNeeds.length > 0 ? selectedNeeds : [activePath.needs[0]],
      cohortSize,
      preferredMonth,
      organisation: organisation.trim(),
      contactName: contactName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      notes: notes.trim(),
      status: 'new',
      createdAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem(INQUIRIES_KEY) || '[]') as StoredInquiry[];
      localStorage.setItem(INQUIRIES_KEY, JSON.stringify([record, ...existing].slice(0, 20)));
    } catch {
      // Ignore storage error
    }

    setSubmitted(record);
    playChime([523.25, 659.25, 783.99], 0.15);
    showToast('Partnership Enquiry Saved', 'Ready to send directly on WhatsApp or review in Admin (M5).', 'success');
  };

  const whatsappText = submitted
    ? encodeURIComponent(
        `Hi InteractUp Team! Partnership Enquiry (${submitted.id})\nPath: ${submitted.type}\nOrganisation: ${submitted.organisation}\nContact: ${submitted.contactName} (${submitted.phone})\nNeeds: ${submitted.needs.join(', ')}\nScale: ${submitted.cohortSize} • Timing: ${submitted.preferredMonth}${submitted.notes ? `\nNotes: ${submitted.notes}` : ''}`
      )
    : '';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="text-center space-y-3">
        <Badge tone="cyan">Partnership Wizard</Badge>
        <h1 className="text-3xl sm:text-5xl font-black text-[var(--text-primary)]">
          PARTNER WITH INTERACTUP
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl mx-auto">
          Whether launching a College Chapter, commissioning Pan-India Live Audits, or sponsoring a Branded Youth Competition—configure your partnership brief in 4 quick steps.
        </p>
      </div>

      {submitted ? (
        <Card className="p-7 sm:p-9 space-y-5 border-2 border-emerald-500/40">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-8 h-8 text-emerald-400 shrink-0" />
            <div>
              <Badge tone="emerald">Enquiry Logged • {submitted.id}</Badge>
              <h2 className="text-2xl font-black text-[var(--text-primary)] mt-1">
                Proposal Brief Ready!
              </h2>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs sm:text-sm space-y-1.5 text-[var(--text-secondary)]">
            <p><strong className="text-[var(--text-primary)]">Path:</strong> {submitted.type}</p>
            <p><strong className="text-[var(--text-primary)]">Organisation:</strong> {submitted.organisation}</p>
            <p><strong className="text-[var(--text-primary)]">Scope:</strong> {submitted.needs.join(' • ')}</p>
            <p><strong className="text-[var(--text-primary)]">Scale &amp; Timing:</strong> {submitted.cohortSize} ({submitted.preferredMonth})</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              variant="secondary"
              size="lg"
              href={`https://wa.me/918383848516?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="w-4 h-4" /> Continue to WhatsApp (+91 83838 48516)
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => {
                setSubmitted(null);
                setStep(1);
              }}
            >
              Submit Another Brief
            </Button>
          </div>
        </Card>
      ) : (
        <Card className="p-6 sm:p-8 space-y-6">
          {/* Stepper Indicator */}
          <div className="grid grid-cols-4 gap-2">
            {[
              { n: 1, label: '1. Who Are You' },
              { n: 2, label: '2. Scope' },
              { n: 3, label: '3. Scale & Time' },
              { n: 4, label: '4. Contact' },
            ].map((s) => (
              <button
                key={s.n}
                type="button"
                disabled={s.n > step + 1}
                onClick={() => { if (s.n <= step + 1) setStep(s.n as 1 | 2 | 3 | 4); }}
                className={`py-2 px-2 rounded-xl text-[11px] sm:text-xs font-bold border transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${
                  step === s.n
                    ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white border-transparent'
                    : step > s.n
                    ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-400'
                    : 'bg-[var(--bg-subtle)] border-[var(--border-subtle)] text-[var(--text-muted)]'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-xl font-extrabold text-[var(--text-primary)]">Choose your partnership path</h2>
              <div className="grid grid-cols-1 gap-3">
                {PARTNER_PATHS.map((path) => (
                  <button
                    key={path.id}
                    type="button"
                    onClick={() => {
                      setPartnerType(path.id);
                      setSelectedNeeds([]);
                    }}
                    className={`p-4 rounded-2xl border text-left flex items-start gap-4 transition-all cursor-pointer ${
                      partnerType === path.id
                        ? 'bg-violet-500/20 border-cyan-400'
                        : 'bg-[var(--bg-subtle)] border-[var(--border-subtle)] hover:border-violet-400/50'
                    }`}
                  >
                    <span className="text-3xl">{path.icon}</span>
                    <div>
                      <h3 className="text-base font-bold text-[var(--text-primary)]">{path.title}</h3>
                      <p className="text-xs text-[var(--text-secondary)] mt-0.5">{path.subtitle}</p>
                    </div>
                  </button>
                ))}
              </div>
              <div className="flex justify-end">
                <Button onClick={() => setStep(2)}>
                  Next: Select Goals <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-xl font-extrabold text-[var(--text-primary)]">
                What outcomes are you looking for?
              </h2>
              <div className="flex flex-wrap gap-2">
                {activePath.needs.map((need) => (
                  <Chip
                    key={need}
                    active={selectedNeeds.includes(need)}
                    onClick={() => toggleNeed(need)}
                  >
                    {need}
                  </Chip>
                ))}
              </div>
              <div className="flex justify-between pt-2">
                <Button variant="ghost" onClick={() => setStep(1)}>← Back</Button>
                <Button onClick={() => setStep(3)}>
                  Next: Size &amp; Timing <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-xl font-extrabold text-[var(--text-primary)]">Expected scale &amp; timeline</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                    Cohort / City Scale
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['20–50 Students', '50–200 Students', '5–15 Cities', '45+ Campuses Pan-India'].map((opt) => (
                      <Chip key={opt} active={cohortSize === opt} onClick={() => setCohortSize(opt)}>
                        {opt}
                      </Chip>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                    Preferred Timing
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['Immediate / This Month', 'Next Month', 'Upcoming Semester', 'Flexible'].map((opt) => (
                      <Chip key={opt} active={preferredMonth === opt} onClick={() => setPreferredMonth(opt)}>
                        {opt}
                      </Chip>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex justify-between pt-2">
                <Button variant="ghost" onClick={() => setStep(2)}>← Back</Button>
                <Button onClick={() => setStep(4)}>
                  Next: Contact Details <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}

          {step === 4 && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-xl font-extrabold text-[var(--text-primary)]">Your contact details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="University / Company Name *"
                  value={organisation}
                  onChange={(e) => setOrganisation(e.target.value)}
                  placeholder="e.g., Delhi University / Acme Retail"
                />
                <Input
                  label="Coordinator / Lead Name *"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Your Full Name"
                />
                <Input
                  label="Official Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@organisation.edu"
                />
                <Input
                  label="Phone / WhatsApp Number *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXXXXXXX"
                />
              </div>
              <Textarea
                label="Additional Requirements (Optional)"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share department focus, target cities, or custom workshop goals..."
              />
              <p className="text-[11px] text-[var(--text-muted)]">
                Privacy note: Submitting saves this brief locally in your browser and prepares a pre-filled WhatsApp message—nothing is sent until you tap Send on WhatsApp.
              </p>
              {error && <p className="text-xs font-semibold text-rose-500">{error}</p>}
              <div className="flex justify-between pt-2">
                <Button variant="ghost" onClick={() => setStep(3)}>← Back</Button>
                <Button type="submit" size="lg">
                  <Send className="w-4 h-4" /> Generate Proposal Brief
                </Button>
              </div>
            </form>
          )}
        </Card>
      )}
    </div>
  );
}
