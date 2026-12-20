import { ExternalLink } from 'lucide-react';
import { FEATURED_PROJECTS, PROJECTS, type ProjectItem } from '../data/portfolioData';
import { PillButton } from './ArrowButton';
import { GitHubIcon } from './BrandIcons';
import { ProjectVisual } from './ProjectVisual';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  activeFilter: string | null;
  onClearFilter: () => void;
  onOpenProject: (projectId: string) => void;
  onOpenArchive: () => void;
}

function matchesTechFilter(project: ProjectItem, filter: string | null): boolean {
  if (!filter) return true;
  const hay = [project.category, project.typeLabel, project.subtitle, ...project.tags]
    .join(' ')
    .toLowerCase();
  if (filter.includes('Embedded C')) return hay.includes('c11') || hay.includes('embedded c');
  if (filter.includes('STM32')) return hay.includes('stm32');
  if (filter.includes('Linux')) return hay.includes('posix') || hay.includes('linux');
  if (filter.includes('Python')) return hay.includes('python') || hay.includes('pyside6');
  if (filter.includes('ESP32')) return hay.includes('esp32') || hay.includes('raspberry');
  if (filter.includes('Data Structures')) return hay.includes('hash') || hay.includes('linked');
  if (filter.includes('Supabase')) return hay.includes('supabase') || hay.includes('netlify');
  return true;
}

export function ProjectsSection({
  activeFilter,
  onClearFilter,
  onOpenProject,
  onOpenArchive,
}: ProjectsSectionProps) {
  const list = activeFilter
    ? PROJECTS.filter((p) => matchesTechFilter(p, activeFilter))
    : FEATURED_PROJECTS;

  const totalLabel = String(list.length).padStart(2, '0');

  return (
    <section id="works" className="works wrap" aria-label="Selected projects">
      <Reveal>
        <div className="sec-head">
          <div>
            <h2 className="h2">
              {activeFilter ? activeFilter : `Selected work (${PROJECTS.length})`}
            </h2>
            {activeFilter && (
              <button
                type="button"
                onClick={onClearFilter}
                className="mt-3 px-3.5 py-1.5 rounded-full bg-[#0e0e0e] text-white mono text-xs border-0 cursor-pointer"
              >
                Clear filter ×
              </button>
            )}
          </div>

          <div className="sec-sub">
            <p>
              Real-time STM32 firmware, POSIX Linux utilities, Python/Qt analyzers, and hardware-software systems from my GitHub and engineering work.
            </p>
            <a
              href="/works/"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                  e.preventDefault();
                  onOpenArchive();
                }
              }}
              className="ul-link inline-block no-underline"
            >
              All {PROJECTS.length} projects
            </a>
          </div>
        </div>
      </Reveal>

      <div className="wk-stack">
        {list.map((project, idx) => {
          const cardNumber = String(idx + 1).padStart(2, '0');
          const themeClass =
            project.theme === 'dark'
              ? 'theme-dark'
              : project.theme === 'stone'
              ? 'theme-stone'
              : '';

          return (
            <article
              key={project.id}
              className={`wkc ${themeClass}`}
              style={{ zIndex: idx + 1 }}
            >
              <div className="wkc-body">
                <div>
                  <div className="wkc-top mono">
                    <span>
                      {cardNumber} / {totalLabel}
                    </span>
                    <span>{project.typeLabel}</span>
                  </div>

                  <h3>{project.title}</h3>
                  <p className="wkc-sub mono">{project.subtitle}</p>
                  <p className="wkc-desc">{project.summary}</p>

                  <div className="wkc-tags">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span key={tag} className="wkc-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="wkc-foot">
                  <div className="wkc-res">
                    <b>{project.statValue}</b>
                    <span>{project.statLabel}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`${project.title} GitHub repository`}
                        className={`w-10 h-10 rounded-full grid place-items-center border transition-colors ${
                          project.theme === 'dark'
                            ? 'border-white/25 text-white hover:bg-white hover:text-[#0e0e0e]'
                            : 'border-[#0e0e0e]/20 text-[#0e0e0e] hover:bg-[#0e0e0e] hover:text-white'
                        }`}
                      >
                        <GitHubIcon size={16} />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`${project.title} live demo`}
                        className="w-10 h-10 rounded-full grid place-items-center border border-[#0e0e0e]/20 text-[#0e0e0e] hover:bg-[#ff4d1f] hover:border-[#ff4d1f] hover:text-white transition-colors"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                    <PillButton
                      href={`/work/${project.id}/`}
                      onClick={(e) => {
                        if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                          e.preventDefault();
                          onOpenProject(project.id);
                        }
                      }}
                      variant={project.theme === 'dark' ? 'light' : 'dark'}
                      size="sm"
                    >
                      View case study
                    </PillButton>
                  </div>
                </div>
              </div>

              <div
                className="wkc-media group"
                data-cursor="view"
                onClick={() => onOpenProject(project.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenProject(project.id);
                  }
                }}
                aria-label={`Open ${project.title} case study`}
              >
                <ProjectVisual project={project} />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
