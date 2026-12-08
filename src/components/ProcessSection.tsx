import { PROCESS_STAGES } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function ProcessSection() {
  return (
    <section id="process" className="proc wrap" aria-label="Engineering workflow">
      <Reveal>
        <div className="sec-head">
          <h2 className="h2">Four stages, spec to verified build</h2>
          <div className="sec-sub">
            <p>
              Whether writing a 100 Hz STM32 control loop or a POSIX C utility, every build follows hardware-first scoping and repeatable testing.
            </p>
          </div>
        </div>
      </Reveal>

      <div className="pcard-grid">
        {PROCESS_STAGES.map((stage) => {
          const themeClass =
            stage.theme === 'dark'
              ? 'theme-dark'
              : stage.theme === 'stone'
              ? 'theme-stone'
              : stage.theme === 'orange'
              ? 'theme-orange'
              : 'theme-white';

          return (
            <article key={stage.index} className={`pcard ${themeClass}`}>
              <div>
                <div className="flex items-center justify-between mono text-xs opacity-70">
                  <span>{stage.index}</span>
                  <span>{stage.phase}</span>
                </div>

                <h3>{stage.title}</h3>
                <p className="text-[15px] leading-relaxed opacity-85 max-w-[42ch] m-0">
                  {stage.description}
                </p>
              </div>

              <div className="space-y-4">
                <div
                  className={`pt-4 border-t ${
                    stage.theme === 'dark'
                      ? 'border-white/15'
                      : stage.theme === 'orange'
                      ? 'border-black/15'
                      : 'border-[#0e0e0e]/12'
                  }`}
                >
                  <div className="mono text-[10.5px] uppercase tracking-wider opacity-65 mb-2">
                    {stage.evidenceTitle}
                  </div>
                  <ul className="m-0 p-0 list-none space-y-1 text-xs font-mono opacity-85">
                    {stage.evidenceLines.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>

                <div className="weeks" aria-hidden="true">
                  {Array.from({ length: stage.segmentsTotal }).map((_, segIdx) => (
                    <i key={segIdx} className={segIdx < stage.segmentsActive ? 'on' : ''} />
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
