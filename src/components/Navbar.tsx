'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';

type NavItem = { id: string; label: string };

const navItems: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'team', label: 'Team' },
  { id: 'contact', label: 'Contact' }
];

function cx(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(' ');
}

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  const ids = useMemo<string[]>(() => navItems.map((n) => n.id), []);

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0));
        if (visible[0]?.target?.id) setActiveId(visible[0].target.id);
      },
      {
        root: null,
        rootMargin: '-30% 0px -60% 0px',
        threshold: [0.1, 0.2, 0.3, 0.4, 0.5]
      }
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, [ids]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const onNavClick = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 shadow-sm shadow-slate-900/5 backdrop-blur transition-colors supports-[backdrop-filter]:bg-white/65">
      <div className="container-app flex items-center justify-between py-3 md:py-4">
        <Link href="#home" className="group inline-flex items-center gap-2" onClick={onNavClick}>
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-600 to-blue-700 text-white shadow-sm shadow-sky-500/20 ring-1 ring-sky-500/30 transition group-hover:shadow-md group-hover:shadow-sky-500/20"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 21s-7-4.5-7-11a7 7 0 0114 0c0 6.5-7 11-7 11z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M9 10h6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M12 7v6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="text-lg font-semibold tracking-tight text-slate-900 group-hover:text-slate-950">
            Tenachin
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={`#${item.id}`}
              aria-current={activeId === item.id ? 'location' : undefined}
              className={cx(
                'relative text-sm font-medium text-slate-700 transition-colors hover:text-slate-950',
                activeId === item.id
                  ? 'text-slate-950'
                  : ''
              )}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={cx(
                  'pointer-events-none absolute -bottom-2 left-0 h-0.5 w-full rounded-full bg-sky-600 transition-opacity',
                  activeId === item.id ? 'opacity-100' : 'opacity-0'
                )}
              />
            </Link>
          ))}
          <Link
            href="#contact"
            className="rounded-full bg-gradient-to-r from-sky-600 to-blue-700 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-sky-500/20 transition hover:from-sky-700 hover:to-blue-800"
            onClick={onNavClick}
          >
            Contact
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-xl border border-slate-200/80 bg-white/80 px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-white md:hidden"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d={mobileOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 6h16M4 12h16M4 18h16'}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200/70 bg-white/95 backdrop-blur md:hidden">
          <nav className="container-app py-3" aria-label="Mobile">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={onNavClick}
                  aria-current={activeId === item.id ? 'location' : undefined}
                  className={cx(
                    'rounded-xl px-3 py-2 text-sm font-medium',
                    activeId === item.id
                      ? 'bg-slate-100 text-slate-950'
                      : 'text-slate-700 hover:bg-slate-50'
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="#contact"
                onClick={onNavClick}
                className="mt-1 rounded-xl bg-gradient-to-r from-sky-600 to-blue-700 px-3 py-2 text-center text-sm font-semibold text-white transition hover:from-sky-700 hover:to-blue-800"
              >
                Contact
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
