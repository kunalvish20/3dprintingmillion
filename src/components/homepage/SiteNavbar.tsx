'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { STAGES } from './data';

const STAGE_HREFS = [
  '/programs/learning-journey',
  '/programs/design-cad',
  '/programs/print-create',
  '/programs/who-its-for',
] as const;

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <span className={`hp-brand ${light ? 'is-light' : ''}`}>
      <i aria-hidden="true">
        <b />
        <b />
        <b />
      </i>
      <span>
        3D Printing<small>Millionaire</small>
      </span>
    </span>
  );
}

interface SiteNavbarProps {
  currentPath?: string;
  onSelectStage?: (index: number) => void;
}

export function SiteNavbar({ currentPath = '/future-prod', onSelectStage }: SiteNavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const isHome = currentPath === '/future-prod';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onClickOutside = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMenuOpen(false);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('click', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('click', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const closeMenus = () => {
    setDropdownOpen(false);
    setMenuOpen(false);
  };

  return (
    <header className={`hp-nav-wrap ${scrolled ? 'is-floating' : ''}`}>
      <nav className="hp-nav" ref={navRef} aria-label="Primary navigation">
        <Link href="/future-prod" className="hp-logo" aria-label="3D Printing Millionaire home" onClick={closeMenus}>
          <Brand />
        </Link>

        <button
          type="button"
          className="hp-menu"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-controls="hp-links"
          aria-label="Toggle navigation menu"
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`hp-links ${menuOpen ? 'open' : ''}`} id="hp-links">
          <button
            type="button"
            className="hp-nav-drop-btn"
            onClick={() => setDropdownOpen((o) => !o)}
            aria-expanded={dropdownOpen}
            aria-controls={dropdownOpen ? 'hp-program-options' : undefined}
          >
            Programs
            <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
              <path
                d="m4 6 4 4 4-4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {dropdownOpen && (
            <div className="hp-dropdown" id="hp-program-options">
              <p>Explore the learning journey</p>
              {STAGES.map((stage, i) =>
                isHome && onSelectStage ? (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => {
                      onSelectStage(i);
                      closeMenus();
                      document.getElementById('journey')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    <i>0{i + 1}</i>
                    <span>
                      <strong>{stage.tabLabel}</strong>
                      <small>{stage.tag}</small>
                    </span>
                  </button>
                ) : (
                  <Link key={stage.id} href={STAGE_HREFS[i]} onClick={closeMenus}>
                    <i>0{i + 1}</i>
                    <span>
                      <strong>{stage.tabLabel}</strong>
                      <small>{stage.tag}</small>
                    </span>
                  </Link>
                )
              )}
            </div>
          )}

          {isHome ? (
            <a href="#audience" onClick={closeMenus}>
              Who It&apos;s For
            </a>
          ) : (
            <Link
              href="/programs/who-its-for"
              className={currentPath === '/programs/who-its-for' ? 'is-current' : ''}
              aria-current={currentPath === '/programs/who-its-for' ? 'page' : undefined}
              onClick={closeMenus}
            >
              Who It&apos;s For
            </Link>
          )}

          {isHome ? (
            <a href="#journey" onClick={closeMenus}>
              How It Works
            </a>
          ) : (
            <Link
              href="/programs/learning-journey"
              className={currentPath === '/programs/learning-journey' ? 'is-current' : ''}
              aria-current={currentPath === '/programs/learning-journey' ? 'page' : undefined}
              onClick={closeMenus}
            >
              How It Works
            </Link>
          )}

          {isHome ? (
            <a href="#tools" onClick={closeMenus}>
              Resources
            </a>
          ) : (
            <Link
              href="/resources/tools-technology"
              className={currentPath.startsWith('/resources') ? 'is-current' : ''}
              aria-current={currentPath.startsWith('/resources') ? 'page' : undefined}
              onClick={closeMenus}
            >
              Resources
            </Link>
          )}

          <Link href="/" onClick={closeMenus}>
            Workshops
          </Link>

          <div className="hp-mobile-actions">
            {isHome ? (
              <a className="hp-btn outline" href="#journey" onClick={closeMenus}>
                Explore Programs
              </a>
            ) : (
              <Link className="hp-btn outline" href="/programs/learning-journey" onClick={closeMenus}>
                Explore Programs
              </Link>
            )}
            <Link className="hp-btn" href="/" onClick={closeMenus}>
              Join Workshop
            </Link>
          </div>
        </div>

        <div className="hp-nav-actions">
          {isHome ? (
            <a className="hp-btn outline" href="#journey">
              Explore Programs
            </a>
          ) : (
            <Link className="hp-btn outline" href="/programs/learning-journey">
              Explore Programs
            </Link>
          )}
          <Link className="hp-btn" href="/">
            Join Workshop
          </Link>
        </div>
      </nav>
    </header>
  );
}
