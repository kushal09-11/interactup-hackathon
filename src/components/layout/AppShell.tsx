import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Search,
  Sun,
  Moon,
  Menu,
  X,
  ChevronDown,
  MessageCircle,
  Users,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { EXTERNAL_LINKS } from '../../data/home';
import { MEMBER1_NAV_GROUPS, MEMBER2_STUB_ROUTES } from '../../data/navigation';
import { ScrollProgress } from '../ui';
import { MoltenLoader } from '../motion/MoltenInk';
import { CommandPalette } from './CommandPalette';
import { TeamLoginModal } from './TeamLoginModal';
import { Footer } from './Footer';

export function AppShell({ children }: { children: React.ReactNode }) {
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [teamModalOpen, setTeamModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen flex flex-col neon-grid-bg">
      <MoltenLoader isDark={isDark} />
      <ScrollProgress />

      {/* Top Molten Ink Editorial Header */}
      <header
        className="sticky top-0 z-50 border-b-[1.5px] border-[var(--ink-border)] backdrop-blur-md no-print transition-colors duration-200"
        style={{ backgroundColor: isDark ? 'rgba(13,13,13,0.9)' : 'rgba(246,212,0,0.9)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          {/* Brand + Molten X-Mark */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <svg
              className="w-5 h-5 text-[var(--text-primary)] transition-transform duration-300 group-hover:rotate-90"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <g fill="currentColor">
                <circle cx="12" cy="12" r="3.2" />
                <circle cx="5" cy="5" r="2.8" />
                <circle cx="19" cy="5" r="2.8" />
                <circle cx="5" cy="19" r="2.8" />
                <circle cx="19" cy="19" r="2.8" />
              </g>
            </svg>
            <img
              src="/assets/images/logo.png"
              alt="InteractUp"
              className="w-8 h-8 rounded-lg object-contain bg-[#0d0d0d] p-1 border-[1.5px] border-[var(--ink-border)]"
            />
            <div className="leading-none">
              <span className="font-heading font-black text-base sm:text-lg tracking-[-0.04em] text-[var(--text-primary)]">
                Interact<span className="font-script text-xl sm:text-2xl font-bold ml-0.5">Up</span>
              </span>
              <span className="block text-[8px] font-bold uppercase tracking-[0.2em] text-[var(--text-primary)]/70">
                Global Ecosystem
              </span>
            </div>
          </Link>

          {/* Desktop Pill Navigation */}
          <nav className="hidden lg:flex items-center gap-1.5" aria-label="Main Navigation">
            <Link
              to="/"
              className={`mit-pill inline-flex items-center ${
                location.pathname === '/'
                  ? 'bg-[var(--accent-bg)] !text-[var(--accent-fg)]'
                  : ''
              }`}
            >
              Home
            </Link>

            {MEMBER1_NAV_GROUPS.map((group) => (
              <div
                key={group.title}
                className="relative"
                onMouseEnter={() => setOpenDropdown(group.title)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() => setOpenDropdown((p) => (p === group.title ? null : group.title))}
                  className="mit-pill inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>{group.title}</span>
                  <ChevronDown className="w-3 h-3 opacity-80" />
                </button>

                <AnimatePresence>
                  {openDropdown === group.title && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.14 }}
                      className="absolute left-0 top-full pt-2.5 w-72 z-50"
                    >
                      <div className="glass-panel rounded-2xl p-2 space-y-1">
                        {group.items.map((item) => {
                          const active = location.pathname === item.to;
                          return (
                            <Link
                              key={item.to}
                              to={item.to}
                              className={`block p-2.5 rounded-xl transition-colors border-[1.5px] ${
                                active
                                  ? 'bg-[var(--accent-bg)] text-[var(--accent-fg)] border-[var(--ink-border)]'
                                  : 'border-transparent hover:border-[var(--ink-border)] hover:bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-extrabold">{item.label}</span>
                                <span
                                  className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wider border border-[var(--ink-border)] ${
                                    active
                                      ? 'bg-[#f6d400] text-[#0d0d0d]'
                                      : 'bg-[#3fe0c5] text-[#0d0d0d]'
                                  }`}
                                >
                                  {item.module}
                                </span>
                              </div>
                              <p
                                className={`text-[11px] mt-0.5 line-clamp-1 ${
                                  active ? 'opacity-80' : 'text-[var(--text-muted)]'
                                }`}
                              >
                                {item.description}
                              </p>
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}

            <Link
              to="/immersion"
              className={`mit-pill inline-flex items-center gap-1 ${
                location.pathname === '/immersion'
                  ? 'bg-[#ff4b3a] !text-white !border-[#0d0d0d]'
                  : ''
              }`}
            >
              <Sparkles className="w-3 h-3" />
              Immersion
            </Link>
          </nav>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-2">
            {/* Command Palette Trigger */}
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border-[1.5px] border-[var(--ink-border)] text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--text-primary)] hover:bg-[var(--accent-bg)] hover:text-[var(--accent-fg)] transition-colors cursor-pointer"
              title="Open Quick Search (Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Search</span>
              <kbd className="hidden xl:inline px-1.5 py-0.5 text-[9px] rounded bg-[var(--bg-subtle)] border border-current/30">
                ⌘K
              </kbd>
            </button>

            {/* Theme Toggle: Molten Yellow <-> Obsidian Ink */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to Molten Yellow Theme' : 'Switch to Obsidian Ink Theme'}
              title={
                isDark
                  ? 'Obsidian Ink Active — Switch to Hot Yellow'
                  : 'Hot Yellow Active — Switch to Obsidian Ink'
              }
              className="p-2 rounded-full border-[1.5px] border-[var(--ink-border)] text-[var(--text-primary)] hover:bg-[var(--accent-bg)] hover:text-[var(--accent-fg)] transition-colors cursor-pointer"
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>

            {/* Team Login Entry */}
            <button
              type="button"
              onClick={() => setTeamModalOpen(true)}
              className="hidden md:inline-flex items-center gap-1.5 mit-pill cursor-pointer"
            >
              <Users className="w-3 h-3" />
              Login
            </button>

            {/* Join WhatsApp CTA */}
            <a
              href={EXTERNAL_LINKS.whatsappCommunity}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--accent-bg)] text-[var(--accent-fg)] border-[1.5px] border-[var(--ink-border)] text-[10px] font-bold uppercase tracking-[0.14em] shadow-[2px_2px_0px_var(--ink-shadow)] hover:-translate-y-0.5 transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Join Free
            </a>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((p) => !p)}
              className="lg:hidden p-2 rounded-full border-[1.5px] border-[var(--ink-border)] text-[var(--text-primary)] cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden border-t-[1.5px] border-[var(--ink-border)] bg-[var(--bg-elevated)]"
            >
              <div className="p-4 space-y-5 max-h-[78vh] overflow-y-auto">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setPaletteOpen(true);
                  }}
                  className="w-full flex items-center gap-2 px-4 py-2.5 rounded-full border-[1.5px] border-[var(--ink-border)] text-xs font-bold text-[var(--text-primary)]"
                >
                  <Search className="w-4 h-4" />
                  Quick search pages &amp; 13 initiatives...
                </button>

                {MEMBER1_NAV_GROUPS.map((group) => (
                  <div key={group.title} className="space-y-1.5">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[var(--text-muted)] px-1">
                      {group.title}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {group.items.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          className="px-3.5 py-2.5 rounded-xl border-[1.5px] border-[var(--ink-border)]/40 bg-[var(--bg-page)]/40 text-xs font-bold text-[var(--text-primary)] flex items-center justify-between"
                        >
                          <span>{item.label}</span>
                          <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded-full bg-[#3fe0c5] text-[#0d0d0d]">
                            {item.module}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="space-y-1.5">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[var(--text-muted)] px-1">
                    Member 2 Scope (M4 &amp; M5 Stubs)
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {MEMBER2_STUB_ROUTES.slice(0, 4).map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="px-3 py-2 rounded-xl border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-muted)]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setTeamModalOpen(true);
                    }}
                    className="flex-1 py-2.5 rounded-full border-[1.5px] border-[var(--ink-border)] text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]"
                  >
                    Team Login
                  </button>
                  <a
                    href={EXTERNAL_LINKS.whatsappCommunity}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 rounded-full bg-[var(--accent-bg)] text-[var(--accent-fg)] border-[1.5px] border-[var(--ink-border)] text-xs font-bold uppercase tracking-wider text-center"
                  >
                    Join WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      <Footer />

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      <TeamLoginModal open={teamModalOpen} onClose={() => setTeamModalOpen(false)} />
    </div>
  );
}
