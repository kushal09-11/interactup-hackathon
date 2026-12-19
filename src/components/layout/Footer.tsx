import { Link } from 'react-router-dom';
import { MessageCircle, ArrowUpRight } from 'lucide-react';
import { LinkedInIcon, InstagramIcon } from '../ui/BrandIcons';
import { EXTERNAL_LINKS } from '../../data/home';

export function Footer() {
  return (
    <footer className="mt-24 bg-[var(--bg-surface)] border-t border-[var(--border-hairline)] no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Double-ruled 3-action editorial band */}
        <div className="py-10 border-b border-[var(--border-hairline)] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--border-hairline)]">
          <div className="py-4 md:py-0 md:pr-8 flex flex-col justify-between gap-3">
            <span className="font-mono-label text-[var(--text-muted)]">01 / Practice</span>
            <Link
              to="/speak-booth"
              className="group flex items-end justify-between gap-4 text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
            >
              <span className="text-xl font-bold tracking-tight">30s Speaker Booth</span>
              <ArrowUpRight className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
          <div className="py-4 md:py-0 md:px-8 flex flex-col justify-between gap-3">
            <span className="font-mono-label text-[var(--text-muted)]">02 / Community</span>
            <a
              href={EXTERNAL_LINKS.whatsappCommunity}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-end justify-between gap-4 text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
            >
              <span className="text-xl font-bold tracking-tight">Join Official WhatsApp</span>
              <ArrowUpRight className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
          <div className="py-4 md:py-0 md:pl-8 flex flex-col justify-between gap-3">
            <span className="font-mono-label text-[var(--text-muted)]">03 / Partnerships</span>
            <Link
              to="/partner"
              className="group flex items-end justify-between gap-4 text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
            >
              <span className="text-xl font-bold tracking-tight">Partner With Us</span>
              <ArrowUpRight className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* Monospace sitemap */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/assets/images/logo.png"
                alt="InteractUp Logo"
                className="w-9 h-9 rounded-lg object-contain p-1 border border-[var(--border-hairline)]"
                style={{ backgroundColor: 'var(--logo-plate)' }}
              />
              <div>
                <span className="font-heading font-extrabold text-base tracking-tight text-[var(--text-primary)]">
                  INTERACT<span className="text-[var(--accent-primary)]">UP</span>
                </span>
                <p
                  className="text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  Global Speaking &amp; Leadership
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
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[var(--border-hairline)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-colors"
              >
                <LinkedInIcon className="w-3.5 h-3.5" /> LinkedIn
              </a>
              <a
                href={EXTERNAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[var(--border-hairline)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-rose)] hover:border-[var(--accent-rose)] transition-colors"
              >
                <InstagramIcon className="w-3.5 h-3.5" /> Instagram
              </a>
            </div>
          </div>

          {/* Skill Studio */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-mono-label text-[var(--text-muted)]">Skill Studio</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/speak-booth" className="editorial-link text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">30s Speaker Booth</Link></li>
              <li><Link to="/streak-arena" className="editorial-link text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">Streak Arena</Link></li>
              <li><Link to="/linkedin-builder" className="editorial-link text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">LinkedIn Builder</Link></li>
              <li><Link to="/find-your-circle" className="editorial-link text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">Find Your Circle</Link></li>
            </ul>
          </div>

          {/* Community */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-mono-label text-[var(--text-muted)]">Community</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/events" className="editorial-link text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">Events &amp; Showcases</Link></li>
              <li><Link to="/gallery" className="editorial-link text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">Event Gallery</Link></li>
              <li><Link to="/announcements" className="editorial-link text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">Announcements</Link></li>
              <li><Link to="/committee" className="editorial-link text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">Core Committee</Link></li>
              <li><Link to="/startup" className="editorial-link text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">Startup Launchpad</Link></li>
              <li><Link to="/mind-nutrients" className="editorial-link text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">Mind Nutrients</Link></li>
            </ul>
          </div>

          {/* Programs */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-mono-label text-[var(--text-muted)]">Programs</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/initiatives" className="editorial-link text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">13 Initiatives</Link></li>
              <li><Link to="/live-projects" className="editorial-link text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">Live Projects</Link></li>
              <li><Link to="/colleges" className="editorial-link text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">College Chapters</Link></li>
              <li><Link to="/immersion" className="editorial-link text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">Delhi Immersion</Link></li>
              <li><Link to="/impact" className="editorial-link text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">Impact &amp; Brand</Link></li>
            </ul>
          </div>

          {/* Contact Desk */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-mono-label text-[var(--text-muted)]">Contact Desk</h4>
            <a
              href={EXTERNAL_LINKS.whatsappDirect}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3.5 rounded-xl bg-[var(--accent-mint-soft)] border border-[var(--accent-mint-border)] hover:border-[var(--accent-mint)] transition-colors group"
            >
              <div>
                <p className="text-xs font-semibold text-[var(--accent-mint)] flex items-center gap-1.5">
                  <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Desk
                </p>
                <p
                  className="text-[11px] text-[var(--text-secondary)] mt-1"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {EXTERNAL_LINKS.whatsappPhoneDisplay}
                </p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[var(--accent-mint)] shrink-0" />
            </a>
            <ul className="space-y-2 text-xs pt-1">
              <li>
                <Link to="/faq" className="editorial-link text-[var(--text-muted)] hover:text-[var(--accent-primary)]">
                  Speaking Guide &amp; FAQ
                </Link>
              </li>
              <li>
                <Link to="/portal" className="editorial-link text-[var(--text-muted)] hover:text-[var(--accent-primary)]">
                  Member Portal
                </Link>
              </li>
              <li>
                <Link to="/admin" className="editorial-link text-[var(--text-muted)] hover:text-[var(--accent-primary)]">
                  Admin Console
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Single clean copyright bar */}
        <div className="border-t border-[var(--border-hairline)] py-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-label text-[var(--text-muted)]">
          <span>&copy; 2026 InteractUp Community</span>
          <span>Speaking &bull; Debate &bull; Live Projects &bull; Global Meets</span>
          <span>Client-side tools run locally</span>
        </div>
      </div>
    </footer>
  );
}
