import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, BookOpen, Github, Moon, Search, Sun, X } from 'lucide-react';
import { NAV_ITEMS, NavEntry, NavGroup } from '../lib/navItems';
import { CommandPalette } from './CommandPalette';

const GROUPS: NavGroup[] = ['Product', 'Case Studies', 'Validation'];
const THEME_KEY = 'vortexcfd-studies-theme';

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [dark, setDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem(THEME_KEY) === 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
      localStorage.setItem(THEME_KEY, 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem(THEME_KEY, 'light');
    }
  }, [dark]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
      if (e.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
    window.scrollTo({ top: 0 });
  }, [location.pathname]);

  const currentIndex = Math.max(
    0,
    NAV_ITEMS.findIndex((i) => i.path === location.pathname)
  );
  const currentNav = NAV_ITEMS[currentIndex] ?? NAV_ITEMS[0];
  const prevNav: NavEntry | null = currentIndex > 0 ? NAV_ITEMS[currentIndex - 1] : null;
  const nextNav: NavEntry | null =
    currentIndex < NAV_ITEMS.length - 1 ? NAV_ITEMS[currentIndex + 1] : null;
  const prevKicker = prevNav ? (prevNav.chapter ? `PREV CH. ${prevNav.chapter}` : 'PREV') : '';
  const nextKicker = nextNav ? (nextNav.chapter ? `NEXT CH. ${nextNav.chapter}` : 'NEXT') : '';

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <header className="sticky top-0 z-30 h-12 border-b border-[var(--rule-hairline)] bg-[var(--bg-canvas)]/92 backdrop-blur-sm">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-2 px-3 sm:px-6">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open page index"
              className="inline-flex items-center gap-1.5 rounded-[2px] border border-[var(--rule-hairline)] bg-[var(--bg-plate)] px-2 py-1 font-sans-ui text-xs font-medium text-[var(--ink-primary)] transition hover:bg-[var(--ink-primary)] hover:text-[var(--bg-canvas)] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blueprint)]"
            >
              <BookOpen className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span className="hidden sm:inline">Contents</span>
            </button>

            <Link
              to="/"
              aria-label="VortexCFD Studies home"
              className="truncate font-serif-body text-sm font-semibold tracking-tight text-[var(--ink-primary)] hover:text-[var(--accent-blueprint)]"
            >
              <span className="hidden sm:inline">VortexCFD Studies</span>
              <span className="sm:hidden">VortexCFD</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-2 truncate px-4">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              {currentNav.chapter ? `CH. ${currentNav.chapter}` : currentNav.group}
            </span>
            <span className="font-serif-body italic text-xs text-[var(--ink-secondary)] truncate">
              {currentNav.label}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="inline-flex items-center gap-2 rounded-[2px] border border-[var(--rule-hairline)] bg-[var(--bg-plate)] px-2 py-1 font-sans-ui text-xs text-[var(--ink-secondary)] transition hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blueprint)]"
            >
              <Search className="h-3 w-3" strokeWidth={1.5} />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden font-mono text-[10px] text-[var(--ink-muted)] sm:inline">⌘K</kbd>
            </button>

            <a
              href="https://github.com/ajeet-krish/vortex-cfd"
              target="_blank"
              rel="noreferrer"
              aria-label="Open the VortexCFD solver repository"
              className="inline-flex items-center gap-1.5 rounded-[2px] border border-[var(--rule-hairline)] bg-[var(--bg-plate)] px-2 py-1 font-sans-ui text-xs font-medium text-[var(--ink-primary)] transition hover:bg-[var(--ink-primary)] hover:text-[var(--bg-canvas)] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blueprint)]"
            >
              <Github className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span className="hidden sm:inline">Solver repo</span>
              <span className="sm:hidden">Solver</span>
            </a>

            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              aria-label="Toggle theme"
              className="inline-flex items-center justify-center rounded-[2px] border border-[var(--rule-hairline)] bg-[var(--bg-plate)] p-1.5 text-[var(--ink-primary)] transition hover:bg-[var(--ink-primary)] hover:text-[var(--bg-canvas)] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blueprint)]"
            >
              {dark ? <Sun className="h-3.5 w-3.5" strokeWidth={1.5} /> : <Moon className="h-3.5 w-3.5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 py-8 sm:py-12">
        {children}

        <nav
          aria-label="Page navigation"
          className="mt-16 pt-6 border-t border-[var(--rule-hairline)] flex items-center justify-between gap-4"
        >
          {prevNav ? (
            <Link
              to={prevNav.path}
              className="group inline-flex items-center gap-2 rounded-[2px] border border-[var(--rule-hairline)] bg-[var(--bg-plate)] px-3.5 py-2 text-xs transition hover:border-[var(--accent-blueprint)]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[var(--ink-muted)] group-hover:text-[var(--accent-blueprint)]" strokeWidth={1.5} />
              <div>
                <div className="font-mono text-[10px] text-[var(--ink-muted)]">{prevKicker}</div>
                <div className="font-sans-ui font-medium text-[var(--ink-primary)]">{prevNav.label}</div>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextNav ? (
            <Link
              to={nextNav.path}
              className="group inline-flex items-center gap-2 rounded-[2px] border border-[var(--rule-hairline)] bg-[var(--bg-plate)] px-3.5 py-2 text-xs text-right transition hover:border-[var(--accent-blueprint)]"
            >
              <div>
                <div className="font-mono text-[10px] text-[var(--ink-muted)]">{nextKicker}</div>
                <div className="font-sans-ui font-medium text-[var(--ink-primary)]">{nextNav.label}</div>
              </div>
              <ArrowRight className="h-3.5 w-3.5 text-[var(--ink-muted)] group-hover:text-[var(--accent-blueprint)]" strokeWidth={1.5} />
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </main>

      <footer className="border-t border-[var(--rule-hairline)] py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-center font-mono text-[11px] text-[var(--ink-muted)] sm:flex-row sm:px-6 sm:text-left">
          <span>VortexCFD Studies | Pure-Rust CFD solver case studies and validation</span>
          <nav aria-label="Project links" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <a
              href="https://github.com/ajeet-krish/vortex-cfd"
              target="_blank"
              rel="noreferrer"
              className="text-[var(--accent-blueprint)] hover:underline"
            >
              Solver repo
            </a>
            <a
              href="https://github.com/ajeet-krish/CFD-studies"
              target="_blank"
              rel="noreferrer"
              className="text-[var(--accent-blueprint)] hover:underline"
            >
              Studies source
            </a>
            <a
              href="https://github.com/ajeet-krish/Crucible-FEA"
              target="_blank"
              rel="noreferrer"
              className="text-[var(--accent-blueprint)] hover:underline"
            >
              CrucibleFEA
            </a>
          </nav>
        </div>
      </footer>

      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-40 bg-black/40"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              aria-label="Table of contents"
              className="fixed inset-y-0 left-0 z-50 w-80 max-w-[85vw] border-r border-[var(--rule-hairline)] bg-[var(--bg-canvas)] p-5 overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[var(--rule-hairline)]">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  Site Contents
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close page index"
                  className="rounded-[2px] border border-[var(--rule-hairline)] bg-[var(--bg-plate)] p-1 text-[var(--ink-primary)] hover:bg-[var(--ink-primary)] hover:text-[var(--bg-canvas)]"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
              </div>

              <div className="space-y-6">
                {GROUPS.map((group) => (
                  <div key={group}>
                    <div className="mb-2 font-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
                      {group}
                    </div>
                    <ul className="space-y-1">
                      {NAV_ITEMS.filter((i) => i.group === group).map((item) => {
                        const active = location.pathname === item.path;
                        return (
                          <li key={item.path}>
                            <Link
                              to={item.path}
                              aria-current={active ? 'page' : undefined}
                              className={`block rounded-[2px] px-2.5 py-2 transition ${
                                active
                                  ? 'bg-[var(--bg-plate)] border border-[var(--rule-hairline)] text-[var(--accent-blueprint)] font-medium'
                                  : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-tint)] hover:text-[var(--ink-primary)]'
                              }`}
                            >
                              <div className="flex items-baseline gap-2">
                                {item.chapter && (
                                  <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                                    {item.chapter}
                                  </span>
                                )}
                                <span className="text-xs font-sans-ui">{item.label}</span>
                              </div>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  );
};
