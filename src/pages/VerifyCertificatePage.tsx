import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShieldCheck, ShieldAlert, Search, Award, Calendar, ArrowLeft } from 'lucide-react';
import QRCode from 'qrcode';
import { findCertificateById } from '../utils/streak';
import { Badge, Button, Card, Input } from '../components/ui';

export function VerifyCertificatePage() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const [lookupId, setLookupId] = useState(id);
  const [prevParamId, setPrevParamId] = useState(id);
  const [qrUrl, setQrUrl] = useState('');

  if (id !== prevParamId) {
    setPrevParamId(id);
    setLookupId(id);
  }

  const cert = findCertificateById(id);

  useEffect(() => {
    if (!id) return;
    QRCode.toDataURL(`${window.location.origin}/verify/${id}`, { width: 160, margin: 1 })
      .then(setQrUrl)
      .catch(() => {});
  }, [id]);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="space-y-2">
        <Button to="/streak-arena" variant="ghost" size="sm">
          <ArrowLeft className="w-4 h-4" /> Back to Streak Arena
        </Button>
        <h1 className="text-3xl font-black text-[var(--text-primary)]">Certificate Verification Registry</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Verify any InteractUp Streak Rewards achievement ID for resumes, internships, or LinkedIn credentials.
        </p>
      </div>

      {/* Quick ID Lookup */}
      <Card className="p-5">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (lookupId.trim()) navigate(`/verify/${lookupId.trim()}`);
          }}
          className="flex flex-col sm:flex-row gap-3 items-end"
        >
          <div className="flex-1 w-full">
            <Input
              label="Verification ID"
              value={lookupId}
              onChange={(e) => setLookupId(e.target.value)}
              placeholder="e.g. IUP-2026-GOLD1-8842"
            />
          </div>
          <Button type="submit">
            <Search className="w-4 h-4" /> Verify ID
          </Button>
        </form>
      </Card>

      {cert ? (
        <Card className="p-7 sm:p-9 border-2 border-emerald-500/45 bg-gradient-to-br from-emerald-500/10 via-[var(--bg-glass)] to-cyan-500/10 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2">
              <Badge tone="emerald">
                <ShieldCheck className="w-3.5 h-3.5" /> Authentic &amp; Verified
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-black text-[var(--text-primary)]">{cert.recipientName}</h2>
              <p className="text-sm font-semibold text-cyan-400">{cert.badgeLabel}</p>
            </div>
            {qrUrl && <img src={qrUrl} alt="Verification QR" className="w-24 h-24 rounded-xl bg-white p-1.5" />}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[var(--border-subtle)]">
            <div className="p-3.5 rounded-xl bg-[var(--bg-subtle)]">
              <p className="text-[11px] text-[var(--text-muted)]">Credential ID</p>
              <p className="text-xs font-mono font-bold text-[var(--text-primary)] mt-1">{cert.id}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[var(--bg-subtle)]">
              <p className="text-[11px] text-[var(--text-muted)] inline-flex items-center gap-1">
                <Award className="w-3 h-3 text-amber-400" /> Streak Standing
              </p>
              <p className="text-sm font-bold text-[var(--text-primary)] mt-1">
                {cert.rankName} ({cert.streakCount} Wins)
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-[var(--bg-subtle)]">
              <p className="text-[11px] text-[var(--text-muted)] inline-flex items-center gap-1">
                <Calendar className="w-3 h-3 text-cyan-400" /> Issued Date
              </p>
              <p className="text-sm font-bold text-[var(--text-primary)] mt-1">{cert.issuedAt}</p>
            </div>
          </div>

          <p className="text-xs text-[var(--text-muted)]">
            Track: <strong className="text-[var(--text-secondary)]">{cert.track}</strong>
          </p>
        </Card>
      ) : (
        <Card className="p-8 text-center space-y-3 border border-rose-500/35">
          <ShieldAlert className="w-10 h-10 text-rose-400 mx-auto" />
          <h2 className="text-lg font-bold text-[var(--text-primary)]">Certificate ID Not Found</h2>
          <p className="text-xs text-[var(--text-muted)] max-w-md mx-auto">
            No local or registry certificate matched <code className="text-rose-400">{id}</code>. Try issuing one in the Streak Arena or inspect sample ID{' '}
            <button
              type="button"
              onClick={() => navigate('/verify/IUP-2026-GOLD1-8842')}
              className="text-cyan-400 underline cursor-pointer"
            >
              IUP-2026-GOLD1-8842
            </button>
            .
          </p>
        </Card>
      )}
    </div>
  );
}
