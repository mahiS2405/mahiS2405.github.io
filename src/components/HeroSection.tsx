import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import heroCutout from '../assets/mahesh-hero-cutout.webp';
import avatarPhoto from '../assets/mahesh-photo.webp';
import { ArrowTrack } from './ArrowButton';

interface HeroSectionProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenArchive: () => void;
}

export function HeroSection({ onNavigateSection, onOpenArchive }: HeroSectionProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    if (!finePointer) return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const stage = stageRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      // Respond smoothly across hero stage and directly over the portrait
      if (e.clientY <= rect.bottom + 120) {
        const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2));
        const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2));
        targetX = nx * 28;
        targetY = ny * 15;
      } else {
        targetX = 0;
        targetY = 0;
      }
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const tick = () => {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      if (portraitRef.current) {
        const rot = (curX / 28) * 1.8;
        portraitRef.current.style.transform = `translate3d(calc(-50% + ${curX.toFixed(2)}px), ${curY.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [prefersReducedMotion]);

  const openMenu = () => {
    window.dispatchEvent(new CustomEvent('open-portfolio-menu'));
  };

  return (
    <div id="hero-section" className="ahw">
      <section className="ah-hero" aria-label="Hero introduction">
        {/* Left / Main Orange Stage */}
        <div ref={stageRef} className="ah-stagebox">
          <div className="ah-glow" aria-hidden="true" />

          {/* Top Bar */}
          <div className="ah-topbar">
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('about');
              }}
              className="ah-avatar-pill"
            >
              <img
                src={avatarPhoto}
                alt={`${PROFILE.fullName} — Embedded Systems Engineer`}
                width={800}
                height={800}
                decoding="async"
                className="ah-avatar-img"
              />
              <span>{PROFILE.fullName}</span>
            </a>

            <button
              type="button"
              onClick={openMenu}
              className="ah-menu-mobile"
              aria-label="Open navigation menu"
            >
              <span className="burger-lines" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>

          {/* Semantic H1 Display Headline */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 1, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="ah-headline-wrap"
          >
            <h1 className="ah-name">
              MAHESH
              <br />
              SINDAM
            </h1>
          </motion.div>

          {/* Zoomed Portrait Cutout (slightly below neck) following cursor via rAF */}
          <div ref={portraitRef} className="ah-portrait-stage">
            <motion.img
              initial={prefersReducedMotion ? false : { opacity: 0.9, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              src={heroCutout}
              alt="Portrait illustration of Mahesh Sindam, Embedded Systems and Software Engineer"
              width={857}
              height={709}
              fetchPriority="high"
              decoding="sync"
              className="ah-portrait-img"
            />
          </div>

          {/* Bottom-left Lede & CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 1, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="ah-lede"
          >
            <div className="ah-role-line">{PROFILE.roleLabel}</div>
            <div className="ah-ctas">
              <button
                type="button"
                onClick={() => onNavigateSection('works')}
                className="ah-cta group"
              >
                <span>View my work</span>
                <span className="ah-cta-ic">
                  <ArrowTrack />
                </span>
              </button>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('contact');
                }}
                className="ah-ghost-link"
              >
                Get in touch
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Inset Cream Panel */}
        <motion.aside
          initial={prefersReducedMotion ? false : { opacity: 1, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          className="ah-panel"
          aria-label="Introduction and quick resume"
        >
          <div className="ah-pnav">
            <nav className="ah-pnav-links" aria-label="Hero panel links">
              <a
                href="#works"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('works');
                }}
              >
                Works
              </a>
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('services');
                }}
              >
                Skills
              </a>
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('about');
                }}
              >
                About
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('contact');
                }}
              >
                Contact
              </a>
            </nav>

            <button
              type="button"
              onClick={openMenu}
              className="ah-burger"
              aria-label="Open navigation menu"
            >
              <span className="burger-lines" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>

          <div>
            <p className="ah-intro">
              {PROFILE.introHighlightPrefix}
              <em>{PROFILE.introHighlightAccent}</em>
              {PROFILE.introHighlightSuffix}
            </p>

            <ul className="ah-traits">
              {PROFILE.heroTraits.map((trait) => (
                <li key={trait}>{trait}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <div>
              <div className="ah-label">Resume</div>
              <a
                href="#resume"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('resume');
                }}
                className="ah-cv-card group"
              >
                <div>
                  <div className="font-semibold text-[15px] tracking-tight">
                    {PROFILE.fullName}
                  </div>
                  <div className="text-xs text-[#7b5d57] mt-0.5">
                    B.Tech ENTC · Emertxe Certified · {PROJECTS.length} Projects
                  </div>
                </div>
                <span className="w-9 h-9 rounded-full bg-[#2a1828] grid place-items-center text-[#f4e7d2] shrink-0">
                  <ArrowTrack />
                </span>
              </a>
            </div>

            <div className="ah-panel-foot">
              <span>{PROFILE.location.toUpperCase()}</span>
              <a
                href="/works/"
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    onOpenArchive();
                  }
                }}
                className="font-inherit text-[10.5px] uppercase tracking-[0.06em] text-[#943921] underline underline-offset-2"
              >
                All {PROJECTS.length} Projects →
              </a>
            </div>
          </div>
        </motion.aside>
      </section>
    </div>
  );
}
