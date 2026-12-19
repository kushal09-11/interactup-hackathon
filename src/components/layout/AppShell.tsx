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
    <div className="min-h-screen flex flex-col studio-canvas text-[var(--text-primary)]">
      <ScrollProgress />

      {/* High-opacity frosted sticky editorial header */}
      <header
        className="sticky top-0 z-50 border-b border-[var(--border-hairline)] backdrop-blur-md no-print transition-colors duration-200"
        style={{ backgroundColor: 'var(--bg-glass)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <Link to="/" onClick={closeMenus} className="flex items-center gap-2.5 shrink-0">
            <img
              src="/assets/images/logo.png"
              alt="InteractUp"
              className="w-8 h-8 rounded-lg object-contain p-1 border border-[var(--border-hairline)]"
              style={{ backgroundColor: 'var(--logo-plate)' }}
            />
            <div className="leading-none">
              <span className="font-heading font-extrabold text-[15px] sm:text-base tracking-tight text-[var(--text-primary)]">
                INTERACT<span className="text-[var(--accent-primary)]">UP</span>
              </span>
              <span
                className="block text-[9px] font-medium uppercase tracking-[0.18em] text-[var(--text-muted)] mt-0.5"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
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
                    className={`inline-flex items-center gap-1 whitespace-nowrap px-3 py-2 rounded-lg text-xs font-medium tracking-tight transition-colors cursor-pointer ${
                      hasActive
                        ? 'text-[var(--accent-primary)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span>{group.title}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 opacity-60 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[var(--accent-primary)] opacity-100' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        role="menu"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.14 }}
                        className="absolute left-0 top-full pt-2 w-72 z-50"
                      >
                        <div className="bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-xl shadow-lg overflow-hidden divide-y divide-[var(--border-hairline)]">
                          {group.items.map((item) => {
                            const active = location.pathname === item.to;
                            return (
                              <Link
                                key={item.to}
                                role="menuitem"
                                to={item.to}
                                onClick={closeMenus}
                                className={`block px-4 py-3 transition-colors ${
                                  active
                                    ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                                    : 'hover:bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                                }`}
                              >
                                <span className="block text-xs font-semibold text-[var(--text-primary)]">
                                  {item.label}
                                </span>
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
              className={`whitespace-nowrap px-3 py-2 rounded-lg text-xs font-medium tracking-tight transition-colors inline-flex items-center gap-1.5 ${
                location.pathname === '/immersion'
                  ? 'text-[var(--accent-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--accent-primary)]'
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
              className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap shrink-0 px-3.5 py-1.5 rounded-full bg-[var(--bg-surface)]/70 border border-[var(--border-hairline)] text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--accent-primary)]/60 transition-colors cursor-pointer"
              title="Open Quick Search (Ctrl+K)"
              aria-label="Open Quick Search"
            >
              <Search className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
              <span className="hidden md:inline">Search</span>
              <kbd
                className="hidden xl:inline px-1.5 py-0.5 text-[10px] rounded-md bg-[var(--bg-elevated)] text-[var(--text-muted)]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to Warm White Light Theme' : 'Switch to Obsidian-Navy Dark Theme'}
              title={isDark ? 'Obsidian-Navy Active — Switch to Warm White' : 'Warm White Active — Switch to Obsidian-Navy'}
              className="p-2 rounded-full bg-transparent text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer"
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => setTeamModalOpen(true)}
              className="hidden md:inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 px-3 py-1.5 rounded-full bg-transparent text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer"
            >
              <Users className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
              {user ? user.name.split(' ')[0] : 'Portal'}
            </button>

            <a
              href={EXTERNAL_LINKS.whatsappCommunity}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 px-4 py-1.5 rounded-full bg-[var(--accent-primary)] text-[var(--on-accent)] text-xs font-medium hover:bg-[var(--accent-hover)] transition-colors shadow-sm"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Join Free
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((p) => !p)}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 rounded-lg text-[var(--text-primary)] cursor-pointer hover:bg-[var(--bg-subtle)] transition-colors"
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
              transition={{ duration: 0.2 }}
              className="lg:hidden overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--bg-elevated)]"
            >
              <div className="p-4 space-y-5 max-h-[80vh] overflow-y-auto">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setPaletteOpen(true);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg bg-[var(--bg-surface)] text-xs text-[var(--text-muted)] cursor-pointer"
                >
                  <Search className="w-4 h-4 text-[var(--accent-primary)]" />
                  Quick search pages &amp; 13 initiatives...
                </button>

                {NAV_GROUPS.map((group) => (
                  <div key={group.title} className="space-y-2">
                    <p className="font-mono-label text-[var(--text-muted)] px-1">
                      {group.title}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 border border-[var(--border-hairline)] divide-y sm:divide-y-0 sm:gap-px bg-[var(--border-hairline)]">
                      {group.items.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={closeMenus}
                          className="px-3.5 py-2.5 bg-[var(--bg-elevated)] hover:bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-primary)] flex items-center justify-between transition-colors"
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
                    className="flex-1 py-2.5 rounded-full border border-[var(--border-hairline)] text-xs font-medium text-[var(--text-primary)] cursor-pointer"
                  >
                    Member Portal
                  </button>
                  <a
                    href={EXTERNAL_LINKS.whatsappCommunity}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 rounded-full bg-[var(--accent-primary)] text-[var(--on-accent)] text-xs font-medium text-center"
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
