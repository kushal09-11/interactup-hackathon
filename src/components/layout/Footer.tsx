import { lazy } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, ArrowUpRight } from 'lucide-react';
import { LinkedInIcon, InstagramIcon } from '../ui/BrandIcons';
import { EXTERNAL_LINKS } from '../../data/home';
import { MoltenFooterShell } from '../motion/MoltenInk';
import { Safe3DContainer } from '../three/Safe3DCanvas';

const FooterPrism3D = lazy(() => import('../three/FooterPrism3D'));

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 backdrop-blur-md mt-20 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/assets/images/logo.png"
                alt="InteractUp Logo"
                className="w-10 h-10 rounded-xl object-contain bg-slate-900/80 p-1 border border-white/10"
              />
              <div>
                <span className="font-heading font-extrabold text-lg tracking-tight text-[var(--text-primary)]">
                  INTERACT<span className="text-cyan-600 dark:text-cyan-400">UP</span>
                </span>
                <p className="text-[11px] uppercase tracking-widest text-[var(--text-muted)]">
                  Global Speaking &amp; Leadership Ecosystem
                </p>
              </div>
            </Link>
            <p className="text-sm text-[var(--text-secondary)] max-w-sm leading-relaxed">
              A 100% free global community of 6,000+ student builders, working professionals, and founders across 45+ campuses—conquering stage fear, executing live industry projects, and growing beyond limits.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={EXTERNAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-secondary)] hover:text-cyan-600 dark:hover:text-cyan-400 hover:border-cyan-400/50 transition-colors"
              >
                <LinkedInIcon className="w-3.5 h-3.5" /> LinkedIn
              </a>
              <a
                href={EXTERNAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-secondary)] hover:text-rose-500 dark:hover:text-rose-400 hover:border-rose-400/50 transition-colors"
              >
                <InstagramIcon className="w-3.5 h-3.5" /> Instagram
              </a>
              <a
                href={EXTERNAL_LINKS.whatsappCommunity}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/25 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" /> Join WhatsApp
              </a>
            </div>
          </div>

          {/* Skill Studio */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">Skill Studio</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/speak-booth" className="text-[var(--text-secondary)] hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">30s Speaker Booth</Link></li>
              <li><Link to="/streak-arena" className="text-[var(--text-secondary)] hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Streak Arena</Link></li>
              <li><Link to="/linkedin-builder" className="text-[var(--text-secondary)] hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">LinkedIn Builder</Link></li>
              <li><Link to="/find-your-circle" className="text-[var(--text-secondary)] hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Find Your Circle</Link></li>
            </ul>
          </div>

          {/* Community */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">Community</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/events" className="text-[var(--text-secondary)] hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Events &amp; Showcases</Link></li>
              <li><Link to="/gallery" className="text-[var(--text-secondary)] hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Event Gallery</Link></li>
              <li><Link to="/announcements" className="text-[var(--text-secondary)] hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Announcements</Link></li>
              <li><Link to="/committee" className="text-[var(--text-secondary)] hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Core Committee</Link></li>
              <li><Link to="/startup" className="text-[var(--text-secondary)] hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Startup Launchpad</Link></li>
              <li><Link to="/mind-nutrients" className="text-[var(--text-secondary)] hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Mind Nutrients</Link></li>
            </ul>
          </div>

          {/* Programs & Contact */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">Programs</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/initiatives" className="text-[var(--text-secondary)] hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">13 Initiatives</Link></li>
              <li><Link to="/live-projects" className="text-[var(--text-secondary)] hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Live Projects</Link></li>
              <li><Link to="/colleges" className="text-[var(--text-secondary)] hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">College Chapters</Link></li>
              <li><Link to="/immersion" className="text-[var(--text-secondary)] hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Delhi Immersion</Link></li>
              <li><Link to="/impact" className="text-[var(--text-secondary)] hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Impact &amp; Brand</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">Contact Desk</h4>
            <a
              href={EXTERNAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20 transition-colors group"
            >
              <div>
                <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">WhatsApp Desk</p>
                <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">{EXTERNAL_LINKS.whatsappPhoneDisplay}</p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            </a>
            <ul className="space-y-2 text-xs">
              <li><Link to="/faq" className="font-semibold text-[var(--text-muted)] hover:text-cyan-600 dark:hover:text-cyan-400">Speaking Guide &amp; FAQ →</Link></li>
              <li><Link to="/portal" className="font-semibold text-[var(--text-muted)] hover:text-cyan-600 dark:hover:text-cyan-400">Member Portal →</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[var(--border-subtle)] mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <p>&copy; 2026 InteractUp Community. Built for students, professionals &amp; builders.</p>
          <p>Client-side tools run privately in your browser.</p>
        </div>
      </div>

      <div className="border-t border-[#f6d400]/20 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#f6d400]/70">
        <span>&copy; 2026 InteractUp Community</span>
        <span>Speaking &bull; Debate &bull; Live Projects &bull; Global Meets</span>
        <span>Molten Ink 3D Edition</span>
      </div>
    </MoltenFooterShell>
  );
}
