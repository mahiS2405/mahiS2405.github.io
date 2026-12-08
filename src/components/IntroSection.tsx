import { Code2, Cpu, Globe, Layers, Microchip, Terminal, Wifi } from 'lucide-react';
import { PROFILE, TECH_STACK_CHIPS, VALUE_COLUMNS } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface IntroSectionProps {
  activeFilter: string | null;
  onFilterTech: (tech: string | null) => void;
  onNavigateAbout: () => void;
}

const ICONS = {
  cpu: Cpu,
  chip: Microchip,
  terminal: Terminal,
  code: Code2,
  wifi: Wifi,
  layers: Layers,
  globe: Globe,
} as const;

export function IntroSection({ activeFilter, onFilterTech, onNavigateAbout }: IntroSectionProps) {
  return (
    <section className="intro wrap" aria-label="Engineering introduction">
      <Reveal>
        <h2 className="stmt">
          {PROFILE.statementStart}
          <span className="dim2">{PROFILE.statementMuted}</span>
        </h2>
      </Reveal>

      <Reveal delay={0.08}>
        <div className="plats" role="group" aria-label="Core technologies">
          {TECH_STACK_CHIPS.map((chip) => {
            const Icon = ICONS[chip.icon];
            const isActive = activeFilter === chip.name;
            return (
              <button
                key={chip.name}
                type="button"
                className={`plat ${isActive ? 'active' : ''}`}
                onClick={() => onFilterTech(isActive ? null : chip.name)}
                aria-pressed={isActive}
              >
                <Icon size={15} strokeWidth={1.9} aria-hidden="true" />
                <span>{chip.name}</span>
                <i>{chip.count}</i>
              </button>
            );
          })}
        </div>
      </Reveal>

      <Reveal delay={0.14}>
        <div className="cols">
          {VALUE_COLUMNS.map((col, idx) => (
            <div key={col.title} className="cols-item">
              <h3>{col.title}</h3>
              <p>{col.body}</p>
              {idx === 2 && (
                <div className="mt-4">
                  <a
                    href="#about"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateAbout();
                    }}
                    className="ul-link"
                  >
                    About me
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
