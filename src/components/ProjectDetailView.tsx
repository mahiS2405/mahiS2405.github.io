import { ArrowLeft, ExternalLink, FolderGit2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import { PillButton } from './ArrowButton';
import { GitHubIcon } from './BrandIcons';
import { ProjectVisual } from './ProjectVisual';

interface ProjectDetailViewProps {
  projectId: string;
  onBackHome: () => void;
  onOpenArchive: () => void;
  onSelectProject: (id: string) => void;
}

export function ProjectDetailView({
  projectId,
  onBackHome,
  onOpenArchive,
  onSelectProject,
}: ProjectDetailViewProps) {
  const index = PROJECTS.findIndex((p) => p.id === projectId);
  const project = index >= 0 ? PROJECTS[index] : PROJECTS[0];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <motion.main
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="pt-28 pb-24"
    >
      <div className="wrap">
        {/* Top Breadcrumb Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#0e0e0e]/12">
          <div className="flex items-center gap-4">
            <a
              href="/works/"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                  e.preventDefault();
                  onOpenArchive();
                }
              }}
              className="inline-flex items-center gap-2 text-sm font-medium hover:text-[#ff4d1f] transition-colors no-underline"
            >
              <ArrowLeft size={16} />
              <span>All work ({PROJECTS.length})</span>
            </a>
            <span className="text-[#0e0e0e]/25">/</span>
            <a
              href="/"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                  e.preventDefault();
                  onBackHome();
                }
              }}
              className="text-sm text-[#6e6a63] hover:text-[#0e0e0e] no-underline"
            >
              Home
            </a>
          </div>

          <span className="mono text-[#6e6a63]">
            {PROFILE.fullName} · {project.index} / {String(PROJECTS.length).padStart(2, '0')} · {project.typeLabel}
          </span>
        </div>

        {/* .cs-hero */}
        <header className="py-10 sm:py-14 grid lg:grid-cols-[1.35fr_0.85fr] gap-8 items-end">
          <div>
            <h1 className="font-semibold text-[clamp(2.8rem,6vw,5.8rem)] leading-[0.9] tracking-[-0.06em] m-0">
              {project.title}
            </h1>
            <p className="mt-5 text-lg sm:text-xl text-[#2a2927] max-w-2xl leading-relaxed">
              {project.summary}
            </p>
          </div>

          <div className="lg:text-right space-y-4">
            <div className="mono text-xs text-[#6e6a63] uppercase tracking-wider">
              {project.category} · {project.subtitle}
            </div>
            <div className="flex flex-wrap lg:justify-end gap-2.5">
              {project.githubUrl && (
                <PillButton href={project.githubUrl} external variant="dark" size="sm">
                  View on GitHub
                </PillButton>
              )}
              {project.liveUrl && (
                <PillButton href={project.liveUrl} external variant="acc" size="sm">
                  Open Live Demo
                </PillButton>
              )}
              {project.secondaryLiveUrl && (
                <a
                  href={project.secondaryLiveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#0e0e0e]/20 text-xs font-semibold no-underline hover:border-[#0e0e0e]"
                >
                  <span>Production Site</span>
                  <ExternalLink size={13} />
                </a>
              )}
            </div>
          </div>
        </header>

        {/* Full-Width Showcase Figure */}
        <div className="rounded-[20px] overflow-hidden border border-[#0e0e0e]/12 shadow-sm min-h-[360px]">
          <ProjectVisual project={project} />
        </div>

        {/* Multi-screenshot gallery if available (CRC Explainer / ME Store Manager) */}
        {project.images && project.images.length > 1 && (
          <section className="mt-8" aria-label="Additional application screenshots">
            <div className="mono text-xs uppercase tracking-wider text-[#6e6a63] mb-3">
              Application Screenshots ({project.images.length})
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {project.images.map((src, idx) => {
                const isLanding = src.endsWith('/landing.png');
                const imgW = project.visualType === 'me-store' ? 1024 : 1400;
                const imgH =
                  project.visualType === 'me-store' ? (isLanding ? 640 : 938) : 1050;
                return (
                  <div
                    key={src}
                    className="rounded-2xl overflow-hidden border border-[#0e0e0e]/12 bg-white"
                  >
                    <picture>
                      <source srcSet={src.replace(/\.png$/i, '.webp')} type="image/webp" />
                      <img
                        src={src}
                        alt={`${project.title} screenshot ${idx + 1} — ${project.subtitle}`}
                        width={imgW}
                        height={imgH}
                        className="w-full h-auto object-cover"
                        loading="lazy"
                        decoding="async"
                      />
                    </picture>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* .cs-facts & .cs-story */}
        <div className="mt-14 grid lg:grid-cols-[5fr_7fr] gap-10 items-start">
          {/* Technical Specs Sidebar */}
          <aside className="rounded-[20px] bg-white border border-[#0e0e0e]/12 p-6 sm:p-8 space-y-6">
            <div>
              <div className="mono text-xs uppercase tracking-wider text-[#6e6a63] mb-4">
                Technical Specifications
              </div>
              <dl className="m-0 divide-y divide-[#0e0e0e]/10">
                {project.specs.map((spec) => (
                  <div key={spec.label} className="py-3.5">
                    <dt className="mono text-[11px] uppercase tracking-wider text-[#6e6a63]">
                      {spec.label}
                    </dt>
                    <dd className="m-0 mt-1 text-sm font-medium text-[#0e0e0e]">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <div className="mono text-xs uppercase tracking-wider text-[#6e6a63] mb-2.5">
                Stack &amp; Modules
              </div>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full border border-[#0e0e0e]/20 text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {project.architectureFiles && (
              <div>
                <div className="mono text-xs uppercase tracking-wider text-[#6e6a63] mb-2.5 flex items-center gap-1.5">
                  <FolderGit2 size={13} />
                  <span>Repository Files</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.architectureFiles.map((file) => (
                    <code
                      key={file}
                      className="px-2.5 py-1 rounded-md bg-[#ece9e3] text-[#0e0e0e] font-mono text-[11.5px]"
                    >
                      {file}
                    </code>
                  ))}
                </div>
              </div>
            )}
          </aside>

          {/* Narrative Sections */}
          <div className="space-y-10">
            <section>
              <div className="mono text-xs uppercase tracking-wider text-[#6e6a63] mb-2">
                01 · The Brief
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight m-0 mb-3">
                Problem &amp; Engineering Scope
              </h2>
              <p className="text-[#2a2927] text-base leading-relaxed m-0">{project.brief}</p>
            </section>

            <section>
              <div className="mono text-xs uppercase tracking-wider text-[#6e6a63] mb-2">
                02 · Architecture &amp; Approach
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight m-0 mb-3">
                How It Was Built
              </h2>
              <p className="text-[#2a2927] text-base leading-relaxed m-0">{project.approach}</p>
            </section>

            <section>
              <div className="mono text-xs uppercase tracking-wider text-[#6e6a63] mb-2">
                03 · Key Challenges &amp; Learnings
              </div>
              <ul className="m-0 pl-5 space-y-2.5 text-[#2a2927] text-base leading-relaxed">
                {project.challenges.map((ch) => (
                  <li key={ch}>{ch}</li>
                ))}
              </ul>
            </section>

            {/* .cs-res Highlight Metric */}
            <section className="rounded-[20px] bg-[#0e0e0e] text-white p-7 sm:p-9">
              <div className="mono text-xs uppercase tracking-wider text-white/60 mb-2">
                04 · Outcome
              </div>
              <div className="font-semibold text-[clamp(2.4rem,4.5vw,4rem)] leading-none tracking-tight text-[#ff4d1f]">
                {project.statValue}
              </div>
              <div className="mono text-xs text-white/70 mt-2">{project.statLabel}</div>
              <p className="mt-4 mb-0 text-white/88 text-base leading-relaxed">{project.outcome}</p>

              {project.githubUrl && (
                <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center gap-4">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#ff4d1f] no-underline"
                  >
                    <GitHubIcon size={16} />
                    <span>Inspect source code on GitHub ({PROFILE.githubHandle})</span>
                  </a>
                </div>
              )}
            </section>
          </div>
        </div>

        {/* .cs-next Next Project Teaser Card */}
        <section className="mt-16 pt-12 border-t border-[#0e0e0e]/12">
          <div className="mono text-xs uppercase tracking-wider text-[#6e6a63] mb-4">
            Next project
          </div>
          <div
            data-cursor="view"
            onClick={() => onSelectProject(nextProject.id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectProject(nextProject.id);
              }
            }}
            className="rounded-[20px] bg-[#ece9e3] border border-[#0e0e0e]/12 p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 cursor-pointer hover:bg-[#e5e0d7] transition-colors"
          >
            <div>
              <div className="mono text-xs text-[#6e6a63] mb-2">
                {nextProject.index} / {String(PROJECTS.length).padStart(2, '0')} · {nextProject.typeLabel}
              </div>
              <div className="font-semibold text-[clamp(2rem,4vw,3.8rem)] leading-[0.95] tracking-[-0.05em]">
                {nextProject.title}
              </div>
              <div className="text-sm text-[#2a2927] mt-2">{nextProject.subtitle}</div>
            </div>
            <PillButton
              href={`/work/${nextProject.id}/`}
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                  e.preventDefault();
                  onSelectProject(nextProject.id);
                }
              }}
              variant="dark"
            >
              Next case study
            </PillButton>
          </div>
        </section>
      </div>
    </motion.main>
  );
}
