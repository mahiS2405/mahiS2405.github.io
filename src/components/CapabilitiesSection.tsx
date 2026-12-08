import { useEffect, useRef, useState } from 'react';
import { CAPABILITIES, type CapabilityItem } from '../data/portfolioData';
import { ArrowTrack } from './ArrowButton';
import { Reveal } from './Reveal';

interface CapabilitiesSectionProps {
  selectedId: string | null;
  onSelectCapability: (id: string) => void;
  onJumpToResume: () => void;
}

const DOCK_STYLES: Record<
  CapabilityItem['dockTheme'],
  { bg: string; text: string; muted: string; border: string; badge: string }
> = {
  dark: {
    bg: '#0e0e0e',
    text: '#ffffff',
    muted: 'rgba(255,255,255,0.72)',
    border: 'rgba(255,255,255,0.16)',
    badge: '#ff4d1f',
  },
  stone: {
    bg: '#ece9e3',
    text: '#0e0e0e',
    muted: '#6e6a63',
    border: 'rgba(14,14,14,0.14)',
    badge: '#bd5105',
  },
  cream: {
    bg: '#fffaf5',
    text: '#1d0902',
    muted: '#7d5a47',
    border: 'rgba(29,9,2,0.12)',
    badge: '#bd5105',
  },
  ember: {
    bg: '#1d0902',
    text: '#fffaf5',
    muted: 'rgba(255,250,245,0.74)',
    border: 'rgba(255,250,245,0.16)',
    badge: '#ff6a3d',
  },
  orange: {
    bg: '#ff4d1f',
    text: '#0e0e0e',
    muted: 'rgba(14,14,14,0.78)',
    border: 'rgba(14,14,14,0.18)',
    badge: '#0e0e0e',
  },
};

export function CapabilitiesSection({
  selectedId,
  onSelectCapability,
  onJumpToResume,
}: CapabilitiesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [hlStyle, setHlStyle] = useState({ y: 0, h: 120 });

  useEffect(() => {
    if (!selectedId) return;
    const found = CAPABILITIES.findIndex((c) => c.id === selectedId);
    if (found >= 0) setActiveIndex(found);
  }, [selectedId]);

  useEffect(() => {
    const updateHighlight = () => {
      const el = rowRefs.current[activeIndex];
      if (!el) return;
      setHlStyle({ y: el.offsetTop, h: el.offsetHeight });
    };
    updateHighlight();
    window.addEventListener('resize', updateHighlight);
    return () => window.removeEventListener('resize', updateHighlight);
  }, [activeIndex]);

  const current = CAPABILITIES[activeIndex];
  const dockStyle = DOCK_STYLES[current.dockTheme];

  return (
    <section id="services" className="svc wrap" aria-label="Technical capabilities">
      <Reveal>
        <div className="sec-head">
          <h2 className="h2">Five things I engineer</h2>
          <div className="sec-sub">
            <p>
              From bare-metal microcontroller firmware and POSIX Linux systems to desktop diagnostics and live web tools.
            </p>
            <a
              href="#resume"
              onClick={(e) => {
                e.preventDefault();
                onJumpToResume();
              }}
              className="ul-link"
            >
              Full skill matrix
            </a>
          </div>
        </div>
      </Reveal>

      <div className="ix-wrap">
        <div className="ix-list">
          <div
            className="ix-hl"
            aria-hidden="true"
            style={{
              height: `${hlStyle.h}px`,
              transform: `translateY(${hlStyle.y}px)`,
            }}
          />

          {CAPABILITIES.map((cap, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={cap.id}
                ref={(el) => {
                  rowRefs.current[idx] = el;
                }}
                className={`ix-r group ${isActive ? 'is-active' : ''}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => {
                  setActiveIndex(idx);
                  onSelectCapability(cap.id);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(idx);
                    onSelectCapability(cap.id);
                  }
                }}
              >
                <span className="mono text-xs opacity-65">{cap.index}</span>

                <div>
                  <h3>{cap.title}</h3>
                  <p>{cap.summary}</p>
                </div>

                <span
                  className={`w-10 h-10 rounded-full grid place-items-center border transition-colors ${
                    isActive
                      ? 'border-white/30 bg-[#ff4d1f] text-white'
                      : 'border-[#0e0e0e]/20 text-[#0e0e0e]'
                  }`}
                >
                  <ArrowTrack />
                </span>
              </div>
            );
          })}
        </div>

        {/* One clean supporting visual card on the right in cream/black/stone/orange palette */}
        <aside className="ix-dock" aria-live="polite" style={{ background: dockStyle.bg }}>
          <div
            className="w-full h-full p-8 flex flex-col justify-between transition-colors duration-300"
            style={{ background: dockStyle.bg, color: dockStyle.text }}
          >
            <div className="flex items-center justify-between mono text-[11px]">
              <span style={{ color: dockStyle.muted }}>{current.index} / 05</span>
              <span style={{ color: dockStyle.badge, fontWeight: 600 }}>{current.badgeText}</span>
            </div>

            <div className="space-y-4">
              <div className="text-3xl font-semibold tracking-tight leading-tight">
                {current.title}
              </div>
              <p className="text-[15px] leading-relaxed m-0" style={{ color: dockStyle.muted }}>
                {current.details}
              </p>
            </div>

            <div className="pt-5 space-y-2" style={{ borderTop: `1px solid ${dockStyle.border}` }}>
              <div
                className="mono text-[10.5px] uppercase tracking-wider"
                style={{ color: dockStyle.muted }}
              >
                Verified Build
              </div>
              <div className="text-base font-semibold">{current.featuredBuild}</div>
              <div className="mono text-xs" style={{ color: dockStyle.muted }}>
                {current.coreStack}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
