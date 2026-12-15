import {
  CERTIFICATIONS_AND_AWARDS,
  PROFILE,
  RESUME_TIMELINE,
  RESUME_TOOL_PILLS,
} from '../data/portfolioData';
import { PillButton } from './ArrowButton';
import { Reveal } from './Reveal';

export function ResumeSection() {
  return (
    <section id="resume" className="cv wrap" aria-label="Resume and credentials">
      <Reveal>
        <div className="sec-head">
          <h2 className="h2">My resume</h2>
          <div className="sec-sub">
            <p>Experience, education, certifications, and core embedded &amp; systems tools.</p>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <div className="cv-grid">
          <aside className="cv-card">
            <div className="mono text-xs uppercase tracking-wider text-white/55 mb-2">
              Curriculum Vitae
            </div>
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight m-0 text-white">
              {PROFILE.fullName}
            </h3>
            <p className="mt-2 text-sm text-white/75 leading-relaxed">
              Embedded Software Engineer · B.Tech in Electronics &amp; Telecommunication Engineering · Emertxe Advanced Embedded Systems (Skill India / ESSCI QP ELE/Q1501).
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <PillButton href={PROFILE.resumeDocxUrl} download variant="light" size="sm">
                Download CV (.docx)
              </PillButton>
              <a
                href="/resume.html"
                target="_blank"
                rel="noreferrer noopener"
                className="ul-link text-white text-sm"
              >
                View &amp; Print PDF
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 space-y-3">
              <div className="mono text-[11px] uppercase tracking-wider text-white/55">
                Certifications &amp; Recognition
              </div>
              <ul className="m-0 pl-0 list-none space-y-2.5 text-sm">
                {CERTIFICATIONS_AND_AWARDS.map((cert) => (
                  <li key={cert.title} className="leading-snug">
                    <div className="font-medium text-white/95">{cert.title}</div>
                    <div className="mono text-[11px] text-white/55 mt-0.5">{cert.meta}</div>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div>
            <dl className="cv-list">
              {RESUME_TIMELINE.map((item) => (
                <div key={`${item.period}-${item.role}`} className="cv-row">
                  <dt className="mono text-xs text-[#6e6a63] pt-0.5">{item.period}</dt>
                  <dd className="m-0">
                    <div className="font-semibold text-[17px] tracking-tight text-[#0e0e0e]">
                      {item.role}
                    </div>
                    <div className="text-sm font-medium text-[#ff4d1f] mt-0.5">
                      {item.organization}
                    </div>
                    <p className="mt-2 mb-0 text-sm text-[#2a2927] leading-relaxed">
                      {item.detail}
                    </p>
                  </dd>
                </div>
              ))}

              <div className="cv-row">
                <dt className="mono text-xs text-[#6e6a63] pt-1">Tools &amp; Stack</dt>
                <dd className="m-0 flex flex-wrap gap-2">
                  {RESUME_TOOL_PILLS.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1.5 rounded-full bg-white border border-[#0e0e0e]/12 text-xs font-medium text-[#0e0e0e]"
                    >
                      {tool}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
