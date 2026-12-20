import { ArrowLeft, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { PillButton } from './ArrowButton';
import { GitHubIcon } from './BrandIcons';
import { ProjectVisual } from './ProjectVisual';

interface ProjectsArchiveViewProps {
  onBackHome: () => void;
  onSelectProject: (id: string) => void;
}

const ARCHIVE_TABS = ['All', 'Embedded & IoT', 'Linux & C', 'Python & Web'] as const;
type ArchiveTab = (typeof ARCHIVE_TABS)[number];

function matchesArchiveTab(p: ProjectItem, tab: ArchiveTab): boolean {
  if (tab === 'All') return true;
  const hay = `${p.category} ${p.typeLabel} ${p.tags.join(' ')}`.toLowerCase();
  if (tab === 'Embedded & IoT') {
    return (
      hay.includes('stm32') ||
      hay.includes('esp32') ||
      hay.includes('arduino') ||
      hay.includes('raspberry')
    );
  }
  if (tab === 'Linux & C') {
    return hay.includes('c11') || hay.includes('posix') || hay.includes('bitwise');
  }
  if (tab === 'Python & Web') {
    return hay.includes('python') || hay.includes('supabase') || hay.includes('pyside6');
  }
  return true;
}

export function ProjectsArchiveView({ onBackHome, onSelectProject }: ProjectsArchiveViewProps) {
  const [tab, setTab] = useState<ArchiveTab>('All');
  const filtered = PROJECTS.filter((p) => matchesArchiveTab(p, tab));

  return (
    <motion.main
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="pt-28 pb-24"
    >
      <div className="wrap">
        <div className="pb-8 border-b border-[#0e0e0e]/12 flex flex-wrap items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                onBackHome();
              }
            }}
            className="inline-flex items-center gap-2 text-sm font-medium hover:text-[#ff4d1f] no-underline"
          >
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </a>
          <span className="mono text-[#6e6a63]">Complete Engineering Index · {PROJECTS.length} Builds</span>
        </div>

        <header className="py-10 sm:py-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h1 className="font-semibold text-[clamp(2.8rem,6vw,5.8rem)] leading-[0.9] tracking-[-0.06em] m-0">
              All projects ({PROJECTS.length})
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#2a2927] max-w-2xl">
              Every project documented from my public GitHub repositories, Emertxe Embedded Systems training &amp; internship, and engineering coursework.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
            {ARCHIVE_TABS.map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={`px-4 py-2 rounded-full text-xs font-semibold border cursor-pointer transition-colors ${
                  tab === t
                    ? 'bg-[#0e0e0e] text-white border-[#0e0e0e]'
                    : 'bg-white text-[#0e0e0e] border-[#0e0e0e]/15 hover:border-[#0e0e0e]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </header>

        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="rounded-[20px] bg-white border border-[#0e0e0e]/12 p-5 sm:p-6 flex flex-col justify-between gap-5 hover:border-[#0e0e0e]/30 transition-colors"
            >
              <div>
                <div
                  className="rounded-xl overflow-hidden h-56 cursor-pointer group mb-5"
                  data-cursor="view"
                  onClick={() => onSelectProject(project.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project.id);
                    }
                  }}
                >
                  <ProjectVisual project={project} compact />
                </div>

                <div className="flex items-center justify-between mono text-xs text-[#6e6a63] mb-2">
                  <span>
                    {project.index} / {String(PROJECTS.length).padStart(2, '0')}
                  </span>
                  <span>{project.typeLabel}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight m-0">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm text-[#2a2927] leading-relaxed">{project.summary}</p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full border border-[#0e0e0e]/18 text-[11.5px] font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#0e0e0e]/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${project.title} GitHub`}
                      className="w-9 h-9 rounded-full border border-[#0e0e0e]/20 grid place-items-center hover:bg-[#0e0e0e] hover:text-white transition-colors"
                    >
                      <GitHubIcon size={15} />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${project.title} Live Demo`}
                      className="w-9 h-9 rounded-full border border-[#0e0e0e]/20 grid place-items-center hover:bg-[#ff4d1f] hover:border-[#ff4d1f] hover:text-white transition-colors"
                    >
                      <ExternalLink size={15} />
                    </a>
                  )}
                </div>

                <PillButton
                  href={`/work/${project.id}/`}
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                      e.preventDefault();
                      onSelectProject(project.id);
                    }
                  }}
                  variant="dark"
                  size="sm"
                >
                  Case study
                </PillButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </motion.main>
  );
}
