import { Download, Award, Globe2, CheckCircle2, ArrowRight } from 'lucide-react';
import { IMPACT_METRICS, IMPACT_PILLARS } from '../data/partnerships';
import { Badge, Button, Card, Tilt3DCard } from '../components/ui';
import { useToast } from '../context/ToastContext';

export function ImpactPage() {
  const { showToast } = useToast();

  const downloadMediaKit = async () => {
    const { jsPDF } = await import('jspdf');
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, 210, 48, 'F');

    doc.setTextColor(34, 211, 238);
    doc.setFontSize(10);
    doc.text('INSTITUTIONAL IMPACT & BRAND MEDIA KIT • 2026', 16, 18);

    doc.setTextColor(248, 250, 252);
    doc.setFontSize(22);
    doc.text('INTERACTUP ECOSYSTEM', 16, 30);

    doc.setTextColor(203, 213, 225);
    doc.setFontSize(10);
    doc.text('6,000+ Members  |  45+ Campus Chapters  |  Pan-India Live Audits & Youth Leadership', 16, 40);

    doc.setTextColor(15, 23, 42);
    doc.setFontSize(14);
    doc.text('Core Institutional Metrics', 16, 66);

    doc.setFontSize(10.5);
    IMPACT_METRICS.forEach((m, i) => {
      doc.text(`• ${m.label}: ${m.value} — ${m.detail}`, 18, 76 + i * 9);
    });

    doc.setFontSize(14);
    doc.text('Audited Execution & Brand Legacy Pillars', 16, 122);
    doc.setFontSize(10);
    IMPACT_PILLARS.forEach((p, i) => {
      const y = 132 + i * 24;
      doc.setFont('helvetica', 'bold');
      doc.text(`${i + 1}. ${p.title} (${p.tag})`, 16, y);
      doc.setFont('helvetica', 'normal');
      const lines = doc.splitTextToSize(p.desc, 176);
      doc.text(lines, 18, y + 6);
    });

    doc.setFontSize(10);
    doc.setTextColor(91, 33, 182);
    doc.text('Partner Desk: https://interactup.in  |  WhatsApp: +91 83838 48516', 16, 272);

    doc.save('InteractUp-Brand-Media-Kit-2026.pdf');
    showToast('Media Kit Downloaded', 'Saved one-page InteractUp Brand Media Kit PDF.', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3 max-w-3xl">
          <Badge tone="amber">Institutional Impact &amp; Brand Report</Badge>
          <h1 className="text-3xl sm:text-5xl font-black text-[var(--text-primary)]">
            INTERACTUP NATIONAL IMPACT &amp; BRAND LEGACY
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Pan-India ecosystem across 6,000+ members and 45+ campuses—audited field execution, multi-stream youth leadership, and brand partnerships.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button size="lg" onClick={downloadMediaKit}>
            <Download className="w-4 h-4" /> Download One-Page Media Kit (PDF)
          </Button>
          <Button variant="outline" size="lg" to="/partner">
            Partner With Us <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* 4 Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {IMPACT_METRICS.map((m) => (
          <Tilt3DCard key={m.label} className="p-6 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">{m.label}</span>
            <p className="text-3xl font-black font-display text-[var(--text-primary)]">{m.value}</p>
            <p className="text-xs text-[var(--text-secondary)]">{m.detail}</p>
          </Tilt3DCard>
        ))}
      </div>

      {/* 4 Institutional Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {IMPACT_PILLARS.map((p) => (
          <Card key={p.title} hover className="p-6 space-y-3">
            <Badge tone="violet">{p.tag}</Badge>
            <h2 className="text-xl font-extrabold text-[var(--text-primary)]">{p.title}</h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{p.desc}</p>
          </Card>
        ))}
      </div>

      {/* Cross-Discipline Coverage */}
      <Card className="p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <Globe2 className="w-4 h-4" /> Cross-Disciplinary Reach
          </div>
          <h3 className="text-2xl font-black text-[var(--text-primary)]">
            Every Academic Stream &amp; City Tier Represented
          </h3>
          <div className="flex flex-wrap gap-2 pt-2">
            {['Engineering', 'Medical', 'Law', 'Management & MBA', 'Commerce', 'Arts & Sciences', 'Working Professionals', 'Founders'].map(
              (stream) => (
                <span
                  key={stream}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)]"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  {stream}
                </span>
              )
            )}
          </div>
        </div>
        <div className="flex flex-col gap-2 shrink-0">
          <Button to="/live-projects" variant="secondary">
            <Award className="w-4 h-4" /> Inspect Live Projects
          </Button>
          <Button to="/immersion" variant="outline">
            New Delhi Immersion
          </Button>
        </div>
      </Card>
    </div>
  );
}
