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
      <ScrollProgress />

      {/* Top Glass Header */}
      <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-xl no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <img
              src="/assets/images/logo.png"
              alt="InteractUp"
              className="w-9 h-9 rounded-xl object-contain bg-slate-900/90 p-1 border border-white/15"
            />
            <div className="leading-none">
              <span className="font-heading font-black text-base sm:text-lg tracking-tight text-[var(--text-primary)]">
                INTERACT<span className="text-cyan-400">UP</span>
              </span>
              <span className="block text-[9px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                Global Ecosystem
              </span>
            </div>
          </Link>

          {/* Desktop Grouped Navigation (replaces cluttered 11-link navbar) */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
            <Link
              to="/"
              className={`px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                location.pathname === '/'
                  ? 'bg-violet-500/15 text-violet-400'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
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
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer"
                >
                  <span>{group.title}</span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                </button>

                <AnimatePresence>
                  {openDropdown === group.title && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 top-full pt-2 w-72 z-50"
                    >
                      <div className="glass-panel rounded-2xl p-2 shadow-2xl space-y-1">
                        {group.items.map((item) => {
                          const active = location.pathname === item.to;
                          return (
                            <Link
                              key={item.to}
                              to={item.to}
                              className={`block p-2.5 rounded-xl transition-colors ${
                                active
                                  ? 'bg-violet-500/20 text-[var(--text-primary)]'
                                  : 'hover:bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-bold text-[var(--text-primary)]">{item.label}</span>
                                <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-400 font-semibold">
                                  {item.module}
                                </span>
                              </div>
                              <p className="text-[11px] text-[var(--text-muted)] mt-0.5 line-clamp-1">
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
              className={`px-3 py-2 rounded-xl text-xs font-semibold transition-colors inline-flex items-center gap-1.5 ${
                location.pathname === '/immersion'
                  ? 'bg-amber-500/20 text-amber-400'
                  : 'text-[var(--text-secondary)] hover:text-amber-400 hover:bg-[var(--bg-subtle)]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Immersion
            </Link>
          </nav>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-2">
            {/* Command Palette Trigger */}
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-violet-400/50 transition-colors cursor-pointer"
              title="Open Quick Search (Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden md:inline">Search</span>
              <kbd className="px-1.5 py-0.5 text-[10px] rounded bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
                Ctrl K
              </kbd>
            </button>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to Clean Light Theme' : 'Switch to Midnight Neon Theme'}
              title={isDark ? 'Midnight Neon Active — Switch to Light' : 'Clean Light Active — Switch to Midnight Neon'}
              className="p-2 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-cyan-400 hover:border-cyan-400/50 transition-colors cursor-pointer"
            >
              {isDark ? <Moon className="w-4 h-4 text-cyan-400" /> : <Sun className="w-4 h-4 text-amber-500" />}
            </button>

            {/* Team Login Entry (Member B Handoff) */}
            <button
              type="button"
              onClick={() => setTeamModalOpen(true)}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-violet-400/50 transition-colors cursor-pointer"
            >
              <Users className="w-3.5 h-3.5 text-violet-400" />
              Team Login
            </button>

            {/* Join WhatsApp CTA */}
            <a
              href={EXTERNAL_LINKS.whatsappCommunity}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 text-xs font-bold shadow-md shadow-emerald-500/20 hover:brightness-110 transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Join Free
            </a>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((p) => !p)}
              className="lg:hidden p-2 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[var(--text-primary)] cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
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
              className="lg:hidden overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
            >
              <div className="p-4 space-y-5 max-h-[78vh] overflow-y-auto">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setPaletteOpen(true);
                  }}
                  className="w-full flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs text-[var(--text-muted)]"
                >
                  <Search className="w-4 h-4 text-cyan-400" />
                  Quick search pages &amp; 13 initiatives...
                </button>

                {MEMBER1_NAV_GROUPS.map((group) => (
                  <div key={group.title} className="space-y-1.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] px-1">
                      {group.title}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {group.items.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          className="px-3 py-2 rounded-xl bg-[var(--bg-subtle)]/70 text-xs font-semibold text-[var(--text-primary)] flex items-center justify-between"
                        >
                          <span>{item.label}</span>
                          <span className="text-[10px] text-cyan-400">{item.module}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] px-1">
                    Member 2 Scope (M4 &amp; M5 Stubs)
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {MEMBER2_STUB_ROUTES.slice(0, 4).map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="px-3 py-2 rounded-xl border border-[var(--border-subtle)] text-xs text-[var(--text-muted)]"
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
                    className="flex-1 py-2.5 rounded-xl bg-[var(--bg-subtle)] text-xs font-semibold text-[var(--text-primary)]"
                  >
                    Team Login
                  </button>
                  <a
                    href={EXTERNAL_LINKS.whatsappCommunity}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold text-center"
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
