import { Link } from 'react-router-dom';
import { ShieldCheck, UserCheck, ArrowRight } from 'lucide-react';
import { Modal, Button, Badge } from '../ui';

export function TeamLoginModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Member & Admin Workspace"
      subtitle="Access Career Vault, Leaderboard, Peer Ratings & Content Desk"
      maxWidth="max-w-lg"
    >
      <div className="space-y-4">
        <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] space-y-2">
          <Badge tone="cyan">Local Preview Mode</Badge>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            Explore the Member Portal and Admin Console using browser-local storage. No external accounts or passwords are required during preview.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 border border-[var(--border-hairline)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-hairline)]">
          <Link
            to="/portal"
            onClick={onClose}
            className="p-4 hover:bg-[var(--bg-surface)] transition-colors group"
          >
            <div className="flex items-center justify-between text-sm font-semibold text-[var(--text-primary)]">
              <span className="inline-flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-[var(--accent-mint)]" /> Member Portal
              </span>
              <ArrowRight className="w-4 h-4 text-[var(--accent-primary)] group-hover:translate-x-0.5 transition-transform" />
            </div>
            <p className="text-xs text-[var(--text-muted)] mt-1">Career Vault, leaderboard &amp; peer feedback</p>
          </Link>
          <Link
            to="/admin"
            onClick={onClose}
            className="p-4 hover:bg-[var(--bg-surface)] transition-colors group"
          >
            <div className="flex items-center justify-between text-sm font-semibold text-[var(--text-primary)]">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[var(--accent-primary)]" /> Admin Console
              </span>
              <ArrowRight className="w-4 h-4 text-[var(--accent-primary)] group-hover:translate-x-0.5 transition-transform" />
            </div>
            <p className="text-xs text-[var(--text-muted)] mt-1">Inquiries, events &amp; announcements CRUD</p>
          </Link>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="ghost" onClick={onClose}>Close</Button>
          <Button to="/login" onClick={onClose}>Open Demo Sign-In</Button>
        </div>
      </div>
    </Modal>
  );
}
