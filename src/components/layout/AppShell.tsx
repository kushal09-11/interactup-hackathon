import React, { useEffect, useRef, useState } from 'react';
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
import { useAuth } from '../../context/AuthContext';
import { EXTERNAL_LINKS } from '../../data/home';
import { NAV_GROUPS } from '../../data/navigation';
import { ScrollProgress } from '../ui';
import { MoltenLoader } from '../motion/MoltenInk';
import { CommandPalette } from './CommandPalette';
import { TeamLoginModal } from './TeamLoginModal';
import { Footer } from './Footer';

export function AppShell({ children }: { children: React.ReactNode }) {
  const { isDark, toggleTheme } = useTheme();
  const { user } = useAuth();
  const location = useLocation();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [teamModalOpen, setTeamModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const closeMenus = () => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  };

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
          {/* Brand */}
          <Link to="/" onClick={closeMenus} className="flex items-center gap-2.5 shrink-0">
            <img
              src="/assets/images/logo.png"
              alt="InteractUp"
              className="w-8 h-8 rounded-lg object-contain bg-[#0d0d0d] p-1 border-[1.5px] border-[var(--ink-border)]"
            />
            <div className="leading-none">
              <span className="font-heading font-black text-base sm:text-lg tracking-tight text-[var(--text-primary)]">
                INTERACT<span className="text-cyan-600 dark:text-cyan-400">UP</span>
              </span>
              <span className="block text-[8px] font-bold uppercase tracking-[0.2em] text-[var(--text-primary)]/70">
                Global Ecosystem
              </span>
            </div>
          </Link>

          {/* Desktop Grouped Navigation */}
          <nav ref={navRef} className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
            {NAV_GROUPS.map((group) => {
              const isOpen = openDropdown === group.title;
              const hasActive = group.items.some((item) => item.to === location.pathname);
              return (
                <div
                  key={group.title}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(group.title)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    onClick={() => setOpenDropdown((p) => (p === group.title ? null : group.title))}
                    className={`inline-flex items-center gap-1 whitespace-nowrap px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      hasActive
                        ? 'bg-violet-500/15 text-violet-600 dark:text-violet-300'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    <span>{group.title}</span>
                    <ChevronDown className={`w-3.5 h-3.5 opacity-70 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        role="menu"
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.14 }}
                        className="absolute left-0 top-full pt-2 w-72 z-50"
                      >
                        <div className="glass-panel rounded-2xl p-2 shadow-2xl space-y-1">
                          {group.items.map((item) => {
                            const active = location.pathname === item.to;
                            return (
                              <Link
                                key={item.to}
                                role="menuitem"
                                to={item.to}
                                onClick={closeMenus}
                                className={`block p-2.5 rounded-xl transition-colors ${
                                  active
                                    ? 'bg-violet-500/15 text-[var(--text-primary)]'
                                    : 'hover:bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                                }`}
                              >
                                <span className="block text-xs font-bold text-[var(--text-primary)]">{item.label}</span>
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
              );
            })}

            <Link
              to="/immersion"
              onClick={closeMenus}
              className={`whitespace-nowrap px-3 py-2 rounded-xl text-xs font-semibold transition-colors inline-flex items-center gap-1.5 ${
                location.pathname === '/immersion'
                  ? 'bg-amber-500/20 text-amber-600 dark:text-amber-400'
                  : 'text-[var(--text-secondary)] hover:text-amber-600 dark:hover:text-amber-400 hover:bg-[var(--bg-subtle)]'
              }`}
            >
              <Sparkles className="w-3 h-3" />
              Immersion
            </Link>
          </nav>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap shrink-0 px-3 py-1.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-violet-400/50 transition-colors cursor-pointer"
              title="Open Quick Search (Ctrl+K)"
              aria-label="Open Quick Search"
            >
              <Search className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
              <span className="hidden md:inline">Search</span>
              <kbd className="hidden xl:inline px-1.5 py-0.5 text-[9px] rounded bg-[var(--bg-subtle)] border border-current/30">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to Clean Light Theme' : 'Switch to Midnight Neon Theme'}
              title={isDark ? 'Midnight Neon Active — Switch to Light' : 'Clean Light Active — Switch to Midnight Neon'}
              className="p-2 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-cyan-600 dark:hover:text-cyan-400 hover:border-cyan-400/50 transition-colors cursor-pointer"
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => setTeamModalOpen(true)}
              className="hidden md:inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 px-3 py-1.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-violet-400/50 transition-colors cursor-pointer"
            >
              <Users className="w-3.5 h-3.5 text-violet-500 dark:text-violet-400" />
              {user ? user.name.split(' ')[0] : 'Portal'}
            </button>

            <a
              href={EXTERNAL_LINKS.whatsappCommunity}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 text-xs font-bold shadow-md shadow-emerald-500/20 hover:brightness-110 transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Join Free
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((p) => !p)}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[var(--text-primary)] cursor-pointer"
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
                  className="w-full flex items-center gap-2 px-3.5 py-3 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs text-[var(--text-muted)]"
                >
                  <Search className="w-4 h-4 text-cyan-500" />
                  Quick search pages &amp; 13 initiatives...
                </button>

                {NAV_GROUPS.map((group) => (
                  <div key={group.title} className="space-y-1.5">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[var(--text-muted)] px-1">
                      {group.title}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {group.items.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={closeMenus}
                          className="px-3.5 py-2.5 rounded-xl bg-[var(--bg-subtle)]/70 text-xs font-semibold text-[var(--text-primary)] flex items-center justify-between"
                        >
                          <span>{item.label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setTeamModalOpen(true);
                    }}
                    className="flex-1 py-3 rounded-xl bg-[var(--bg-subtle)] text-xs font-semibold text-[var(--text-primary)]"
                  >
                    Member Portal
                  </button>
                  <a
                    href={EXTERNAL_LINKS.whatsappCommunity}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold text-center"
                  >
                    Join WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">{children}</main>

      <Footer />

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      <TeamLoginModal open={teamModalOpen} onClose={() => setTeamModalOpen(false)} />
    </div>
  );
}
