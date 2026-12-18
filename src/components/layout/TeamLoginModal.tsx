import { Link } from 'react-router-dom';
import { ShieldCheck, Lock, ArrowRight } from 'lucide-react';
import { Modal, Button, Badge } from '../ui';

export function TeamLoginModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="InteractUp Community Access"
      subtitle="Member Portal & Master Admin Console (Module 5 — Teammate Scope)"
      maxWidth="max-w-lg"
    >
      <div className="space-y-4">
        <div className="p-4 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] space-y-2">
          <div className="flex items-center justify-between">
            <Badge tone="violet">Module 5 Handoff Ready</Badge>
            <Lock className="w-4 h-4 text-violet-400" />
          </div>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            This Member 1 release establishes the shared design system, Brand Shell, Skill Tools Studio, and Partnerships/Immersion routes. Firebase Authentication, the Member Portal (Leaderboard, Career Vault, Peer Ratings), and Master Admin Console are scoped to Member 2 (Modules 4 &amp; 5).
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Link
            to="/portal"
            onClick={onClose}
            className="p-3.5 rounded-xl border border-[var(--border-subtle)] hover:border-violet-400/60 bg-[var(--bg-subtle)]/50 transition-all group"
          >
            <div className="flex items-center justify-between text-sm font-semibold text-[var(--text-primary)]">
              <span>Member Portal</span>
              <ArrowRight className="w-4 h-4 text-violet-400 group-hover:translate-x-0.5 transition-transform" />
            </div>
            <p className="text-xs text-[var(--text-muted)] mt-1">/portal • Module 5 stub</p>
          </Link>
          <Link
            to="/admin"
            onClick={onClose}
            className="p-3.5 rounded-xl border border-[var(--border-subtle)] hover:border-cyan-400/60 bg-[var(--bg-subtle)]/50 transition-all group"
          >
            <div className="flex items-center justify-between text-sm font-semibold text-[var(--text-primary)]">
              <span>Admin Console</span>
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
            </div>
            <p className="text-xs text-[var(--text-muted)] mt-1">/admin • Module 5 stub</p>
          </Link>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="ghost" onClick={onClose}>
            Close
          </Button>
          <Button to="/speak-booth" onClick={onClose}>
            Try 30s Speaker Booth
          </Button>
        </div>
      </div>
    </Modal>
  );
}
