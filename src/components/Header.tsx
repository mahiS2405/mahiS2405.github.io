import { useEffect, useState } from 'react';
import { CAPABILITIES, PROFILE, PROJECTS } from '../data/portfolioData';
import { getLenis } from '../utils/lenisScroll';
import { PillButton } from './ArrowButton';

interface HeaderProps {
  isHome: boolean;
  onNavigateHome: (sectionId?: string) => void;
  onOpenArchive: () => void;
  onSelectCapability: (id: string) => void;
}

export function Header({
  isHome,
  onNavigateHome,
  onOpenArchive,
  onSelectCapability,
}: HeaderProps) {
  const [scrolledPastHero, setScrolledPastHero] = useState(!isHome);
  const [overFooter, setOverFooter] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesExpanded, setServicesExpanded] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (!isHome) {
        setScrolledPastHero(true);
      } else {
        const heroEl = document.getElementById('hero-section');
        const threshold = heroEl ? heroEl.offsetHeight - 100 : 540;
        setScrolledPastHero(window.scrollY > threshold);
      }
      const footerEl = document.getElementById('site-footer');
      if (footerEl) {
        const rect = footerEl.getBoundingClientRect();
        setOverFooter(rect.top < 110);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const lenis = getLenis();
    if (lenis) {
      if (menuOpen) lenis.stop();
      else lenis.start();
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      getLenis()?.start();
    };
  }, [menuOpen]);

  useEffect(() => {
    const openHandler = () => setMenuOpen(true);
    window.addEventListener('open-portfolio-menu', openHandler);
    return () => window.removeEventListener('open-portfolio-menu', openHandler);
  }, []);

  const hideBar = (isHome && !scrolledPastHero) || overFooter;

  const handleLink = (sectionId?: string) => {
    setMenuOpen(false);
    onNavigateHome(sectionId);
  };

  return (
    <>
      <header className={`hd ${hideBar ? 'is-hidden' : ''}`} aria-label="Primary navigation">
        <div className="hd-in">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleLink();
            }}
            className="brand-word"
          >
            <span>{PROFILE.fullName}</span>
          </a>

          <nav className="nav-pill" aria-label="Section links">
            <a
              href="#works"
              onClick={(e) => {
                e.preventDefault();
                handleLink('works');
              }}
            >
              Works
            </a>
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                handleLink('services');
              }}
            >
              Capabilities
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                handleLink('about');
              }}
            >
              About
            </a>
            <a
              href="#resume"
              onClick={(e) => {
                e.preventDefault();
                handleLink('resume');
              }}
            >
              Resume
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLink('contact');
              }}
            >
              Contact
            </a>
          </nav>

          <button
            type="button"
            className="burger"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-label="Open navigation menu"
          >
            <span>Menu</span>
            <span className="burger-lines" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>

      <div
        className={`mnav ${menuOpen ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation menu"
      >
        <div className="w-full max-w-[var(--max)] mx-auto flex items-center justify-between py-2 gap-3">
          <button
            type="button"
            onClick={() => handleLink()}
            className="brand-word text-white bg-transparent border-0 cursor-pointer truncate"
          >
            {PROFILE.fullName}
          </button>
          <button
            type="button"
            className="burger shrink-0"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <span>Close</span>
            <span aria-hidden="true" style={{ fontSize: 16, lineHeight: 1 }}>
              ×
            </span>
          </button>
        </div>

        <nav className="w-full max-w-[var(--max)] mx-auto my-auto py-6" aria-label="Drawer navigation">
          <ul className="mnav-list">
            <li className="mnav-item">
              <a
                href="/works/"
                className="mnav-link no-underline"
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    setMenuOpen(false);
                    onOpenArchive();
                  }
                }}
              >
                <span>
                  Projects<sup className="mnav-sup">{PROJECTS.length}</sup>
                </span>
              </a>
            </li>

            <li className="mnav-item">
              <button
                type="button"
                className="mnav-link"
                onClick={() => setServicesExpanded((prev) => !prev)}
                aria-expanded={servicesExpanded}
              >
                <span>
                  Capabilities<sup className="mnav-sup">{CAPABILITIES.length}</sup>
                </span>
                <span style={{ fontSize: 28, fontWeight: 400 }}>
                  {servicesExpanded ? '−' : '+'}
                </span>
              </button>

              {servicesExpanded && (
                <div className="pb-5 pt-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {CAPABILITIES.map((cap) => (
                    <button
                      key={cap.id}
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onSelectCapability(cap.id);
                        onNavigateHome('services');
                      }}
                      className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-left text-white cursor-pointer transition-colors w-full"
                    >
                      <span className="w-9 h-9 rounded-lg shrink-0 grid place-items-center mono text-xs bg-white/10 text-white">
                        {cap.index}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold truncate">{cap.title}</span>
                        <span className="block text-xs text-white/60 truncate">{cap.badgeText}</span>
                      </span>
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => handleLink('services')}
                    className="flex items-center justify-between p-3 rounded-xl text-left cursor-pointer border border-[#ff4d1f]/40 bg-[#ff4d1f]/15 text-[#ff4d1f] font-semibold text-sm w-full"
                  >
                    <span>Explore all capabilities</span>
                    <span>→</span>
                  </button>
                </div>
              )}
            </li>

            <li className="mnav-item">
              <button type="button" className="mnav-link" onClick={() => handleLink('about')}>
                <span>About</span>
              </button>
            </li>

            <li className="mnav-item">
              <button type="button" className="mnav-link" onClick={() => handleLink('resume')}>
                <span>Resume</span>
              </button>
            </li>

            <li className="mnav-item">
              <button type="button" className="mnav-link" onClick={() => handleLink('contact')}>
                <span>Contact</span>
              </button>
            </li>
          </ul>
        </nav>

        <div className="w-full max-w-[var(--max)] mx-auto pt-6 border-t border-white/15 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <PillButton href={`mailto:${PROFILE.email}`} variant="acc" size="sm">
              Write to me
            </PillButton>
            <PillButton href={PROFILE.github} variant="light" size="sm" external>
              GitHub ({PROFILE.githubHandle})
            </PillButton>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-sm w-full md:w-auto">
            <div>
              <div className="mono text-white/50 mb-1">Location</div>
              <div className="text-white/90">{PROFILE.location}</div>
            </div>
            <div>
              <div className="mono text-white/50 mb-1">Say hello</div>
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-white/90 hover:text-[#ff4d1f] no-underline break-all sm:break-normal"
              >
                {PROFILE.email}
              </a>
            </div>
            <div>
              <div className="mono text-white/50 mb-1">Profiles</div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-white/90 hover:text-[#ff4d1f] no-underline"
                >
                  LinkedIn
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-white/90 hover:text-[#ff4d1f] no-underline"
                >
                  GitHub ({PROFILE.githubHandle})
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
