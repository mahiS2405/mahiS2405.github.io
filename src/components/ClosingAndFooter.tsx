import { Check, Copy, Mail, Phone } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { FEATURED_PROJECTS, PROFILE } from '../data/portfolioData';
import { smoothScrollTo } from '../utils/lenisScroll';
import { ArrowTrack, PillButton } from './ArrowButton';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { Reveal } from './Reveal';

interface ClosingAndFooterProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenArchive: () => void;
  onOpenProject: (projectId: string) => void;
}

const WORD_CHARS = Array.from(PROFILE.fullName);

export function ClosingAndFooter({
  onNavigateSection,
  onOpenArchive,
  onOpenProject,
}: ClosingAndFooterProps) {
  const [copied, setCopied] = useState(false);
  const [wordRevealed, setWordRevealed] = useState(false);

  const footerRef = useRef<HTMLElement>(null);
  const ftInRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLParagraphElement>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  // Footer .ft-in scroll parallax & .ft-word bottom-to-top reveal + variable-weight cursor wave
  useEffect(() => {
    const footer = footerRef.current;
    const ftIn = ftInRef.current;
    const wordEl = wordRef.current;
    if (!footer || !ftIn || !wordEl) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;

    if (reduced) {
      setWordRevealed(true);
    }

    // 1. Fit --fw dynamically to fill container width cleanly
    let widthTable: number[][] = [];
    let charCenters: number[] = [];
    let baseWidthSum = 0;

    const setCharWeight = (idx: number, weight: number) => {
      const el = charRefs.current[idx];
      if (!el) return;
      el.style.setProperty('--w', weight.toFixed(1));
      const inner = el.firstElementChild as HTMLElement | null;
      if (inner) {
        inner.style.fontVariationSettings = `"wght" ${weight.toFixed(1)}`;
      }
    };

    const interpWidth = (idx: number, weight: number): number => {
      const row = widthTable[idx];
      if (!row) return 0;
      const t = (weight - 100) / 50;
      const i = Math.min(15, Math.max(0, Math.floor(t)));
      const frac = t - i;
      return row[i] * (1 - frac) + row[i + 1] * frac;
    };

    const measureWeightTable = () => {
      const samples = Array.from({ length: 17 }, (_, step) => {
        const w = 100 + step * 50;
        WORD_CHARS.forEach((_, idx) => setCharWeight(idx, w));
        return charRefs.current.map((el) => el?.getBoundingClientRect().width ?? 0);
      });
      widthTable = WORD_CHARS.map((_, idx) => samples.map((row) => row[idx]));
      WORD_CHARS.forEach((_, idx) => setCharWeight(idx, 500));
      baseWidthSum = WORD_CHARS.reduce((sum, _, idx) => sum + interpWidth(idx, 500), 0);
      const wordRect = wordEl.getBoundingClientRect();
      charCenters = charRefs.current.map((el) => {
        if (!el || wordRect.width === 0) return 0.5;
        const r = el.getBoundingClientRect();
        return (r.left + r.width / 2 - wordRect.left) / wordRect.width;
      });
    };

    const fitWordmark = () => {
      WORD_CHARS.forEach((_, idx) => setCharWeight(idx, 500));
      wordEl.style.setProperty('--fw', '100px');
      const parent = wordEl.parentElement;
      if (!parent) return;
      const cs = getComputedStyle(parent);
      const available =
        parent.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      if (wordEl.scrollWidth > 0 && available > 0) {
        wordEl.style.setProperty('--fw', `${(100 * available) / wordEl.scrollWidth}px`);
      }
      if (finePointer && !reduced) {
        measureWeightTable();
      }
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(fitWordmark);
    } else {
      fitWordmark();
    }

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(fitWordmark, 150);
    };
    window.addEventListener('resize', onResize);

    // 2. Bottom-to-top clip reveal when scrolled to footer wordmark
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setWordRevealed(true);
          } else if (entry.boundingClientRect.top > window.innerHeight * 0.9) {
            setWordRevealed(false);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -4% 0px' }
    );
    if (!reduced) {
      io.observe(wordEl);
    }

    // 3. Footer .ft-in subtle scroll parallax + Gaussian variable-weight cursor wave
    let ptrX = -1;
    let ptrY = -1;
    let lastMove = 0;
    let smoothX = 0.5;
    let targetX = 0.5;
    let waveAmp = 0;
    let isDefaultReset = true;
    let rafId = 0;

    const solveConstantWidthWeights = (centerNorm: number, amp: number): number[] => {
      if (!widthTable.length) return WORD_CHARS.map(() => 500);
      const gauss = charCenters.map((c) => Math.exp(-((c - centerNorm) ** 2) / (2 * 0.16 ** 2)));
      const meanG = gauss.reduce((a, b) => a + b, 0) / gauss.length;
      const makeWeights = (base: number) =>
        gauss.map((g) => Math.max(100, Math.min(900, base + amp * (g - meanG) * 2.2)));

      let lo = 100 - 2 * amp;
      let hi = 900 + 2 * amp;
      for (let iter = 0; iter < 24; iter++) {
        const mid = (lo + hi) / 2;
        const wSum = makeWeights(mid).reduce((sum, w, idx) => sum + interpWidth(idx, w), 0);
        if (wSum > baseWidthSum) hi = mid;
        else lo = mid;
      }
      return makeWeights((lo + hi) / 2);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      ptrX = e.clientX;
      ptrY = e.clientY;
      lastMove = performance.now();
    };

    const onPointerLeave = () => {
      ptrX = -1;
      ptrY = -1;
    };

    if (finePointer && !reduced) {
      footer.addEventListener('pointermove', onPointerMove, { passive: true });
      footer.addEventListener('pointerleave', onPointerLeave);
    }

    const tick = () => {
      if (!reduced) {
        // Scroll parallax on .ft-in (-16% -> 0% as footer enters bottom of viewport)
        const fRect = footer.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        if (fRect.top < vh && fRect.bottom > 0) {
          const progress = Math.min(1, Math.max(0, (vh - fRect.top) / Math.max(1, fRect.height)));
          const yPct = -16 * (1 - progress);
          ftIn.style.transform = `translate3d(0, ${yPct.toFixed(2)}%, 0)`;
        }

        // Gaussian cursor weight wave on .ft-word
        if (finePointer && widthTable.length && !(ptrX < 0 && waveAmp < 0.5 && isDefaultReset)) {
          const wRect = wordEl.getBoundingClientRect();
          const inside =
            ptrX >= wRect.left &&
            ptrX <= wRect.right &&
            ptrY >= wRect.top - 40 &&
            ptrY <= wRect.bottom + 20 &&
            performance.now() - lastMove < 1600;

          if (inside && wRect.width > 0) {
            targetX = Math.min(1, Math.max(0, (ptrX - wRect.left) / wRect.width));
          }

          smoothX += (targetX - smoothX) * 0.12;
          waveAmp += ((inside ? 400 : 0) - waveAmp) * 0.09;

          if (waveAmp < 0.5 && !inside) {
            if (!isDefaultReset) {
              WORD_CHARS.forEach((_, idx) => setCharWeight(idx, 500));
              isDefaultReset = true;
            }
          } else {
            isDefaultReset = false;
            solveConstantWidthWeights(smoothX, waveAmp).forEach((w, idx) =>
              setCharWeight(idx, w)
            );
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      io.disconnect();
      footer.removeEventListener('pointermove', onPointerMove);
      footer.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <>
      {/* Closing Contact Section — Clean Full-Width Dark Card (no image) */}
      <section id="contact" className="closing wrap" aria-label="Contact Mahesh Sindam">
        <Reveal>
          <div className="closing-card">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div>
                <div className="mono text-xs uppercase tracking-wider text-white/55 mb-4">
                  Get in touch
                </div>
                <h2 className="font-semibold text-[clamp(2.2rem,4.4vw,4.8rem)] leading-[0.94] tracking-[-0.055em] m-0 max-w-[16ch]">
                  Built to run reliably on{' '}
                  <span className="text-[#ff4d1f]">silicon and screen.</span>
                </h2>
                <p className="mt-5 text-white/75 text-base max-w-[48ch] leading-relaxed m-0">
                  Explore my repositories, download my resume, or reach out directly by email, phone, or LinkedIn.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <PillButton href={`mailto:${PROFILE.email}`} variant="acc">
                  Write to me
                </PillButton>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/18 text-white text-xs font-semibold border border-white/15 cursor-pointer transition-colors"
                >
                  {copied ? <Check size={14} className="text-[#ff4d1f]" /> : <Copy size={14} />}
                  <span>{copied ? 'Email copied' : 'Copy email'}</span>
                </button>
              </div>
            </div>

            <div className="pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-sm text-white/80">
              <div className="flex flex-wrap items-center gap-5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#ff4d1f] no-underline"
                >
                  <Mail size={14} />
                  <span>{PROFILE.email}</span>
                </a>
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#ff4d1f] no-underline"
                >
                  <Phone size={14} />
                  <span>{PROFILE.phone}</span>
                </a>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub profile"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/20 hover:border-[#ff4d1f] hover:text-[#ff4d1f] no-underline text-xs font-medium"
                >
                  <GitHubIcon size={13} />
                  <span>GitHub ({PROFILE.githubHandle})</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LinkedIn profile"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/20 hover:border-[#ff4d1f] hover:text-[#ff4d1f] no-underline text-xs font-medium"
                >
                  <LinkedInIcon size={13} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Dark Minimal Footer with Parallax .ft-in + Bottom-Up Wordmark Rise + Cursor Weight Wave */}
      <footer id="site-footer" ref={footerRef} className="ft">
        <div ref={ftInRef} className="ft-in wrap">
          <div>
            <div className="mono text-xs text-white/55">Say hello</div>
            <a href={`mailto:${PROFILE.email}`} className="ft-mail group">
              <span>{PROFILE.email}</span>
              <span className="w-11 h-11 rounded-full bg-[#ff4d1f] text-white grid place-items-center shrink-0">
                <ArrowTrack />
              </span>
            </a>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-white/65">
              <span>{PROFILE.location}</span>
              <span>·</span>
              <span>{PROFILE.phone}</span>
            </div>
          </div>

          <div className="ft-cols">
            <div>
              <div className="mono text-xs text-white/50 mb-3">Site</div>
              <ul className="list-none m-0 p-0 space-y-2 text-sm font-medium">
                <li>
                  <a
                    href="/works/"
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                        e.preventDefault();
                        onOpenArchive();
                      }
                    }}
                    className="text-white hover:text-[#ff4d1f] no-underline"
                  >
                    All Projects
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection('services');
                    }}
                    className="no-underline hover:text-[#ff4d1f]"
                  >
                    Capabilities
                  </a>
                </li>
                <li>
                  <a
                    href="#process"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection('process');
                    }}
                    className="no-underline hover:text-[#ff4d1f]"
                  >
                    Process
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection('about');
                    }}
                    className="no-underline hover:text-[#ff4d1f]"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#resume"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection('resume');
                    }}
                    className="no-underline hover:text-[#ff4d1f]"
                  >
                    Resume
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="mono text-xs text-white/50 mb-3">Featured Work</div>
              <ul className="list-none m-0 p-0 space-y-2 text-sm font-medium">
                {FEATURED_PROJECTS.slice(0, 5).map((p) => (
                  <li key={p.id}>
                    <a
                      href={`/work/${p.id}/`}
                      onClick={(e) => {
                        if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                          e.preventDefault();
                          onOpenProject(p.id);
                        }
                      }}
                      className="text-white hover:text-[#ff4d1f] no-underline block text-left"
                    >
                      {p.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="mono text-xs text-white/50 mb-3">Connect</div>
              <ul className="list-none m-0 p-0 space-y-2 text-sm font-medium">
                <li>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="no-underline hover:text-[#ff4d1f]"
                  >
                    GitHub ({PROFILE.githubHandle})
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="no-underline hover:text-[#ff4d1f]"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="/resume.html"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="no-underline hover:text-[#ff4d1f]"
                  >
                    Printable Resume
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <p
            ref={wordRef}
            className={`ft-word ${wordRevealed ? 'is-revealed' : ''}`}
            aria-hidden="true"
          >
            {WORD_CHARS.map((ch, idx) => (
              <span
                key={idx}
                ref={(el) => {
                  charRefs.current[idx] = el;
                }}
                className="fwc"
              >
                <span style={{ transitionDelay: `${idx * 42}ms` }}>
                  {ch === ' ' ? '\u00A0' : ch}
                </span>
              </span>
            ))}
          </p>

          <div className="mt-6 pt-5 border-t border-white/14 flex flex-wrap items-center justify-between gap-4 text-xs text-white/55">
            <span>© 2026 {PROFILE.fullName}. Embedded Systems &amp; Software Engineering.</span>
            <button
              type="button"
              onClick={() => smoothScrollTo(0, 1.6)}
              className="bg-transparent border-0 p-0 text-white/80 hover:text-[#ff4d1f] cursor-pointer font-medium"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
