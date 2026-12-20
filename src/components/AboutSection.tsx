import { PROFILE } from '../data/portfolioData';
import aboutPhoto from '../assets/mahesh-photo.webp';
import { Reveal } from './Reveal';

export function AboutSection() {
  return (
    <section id="about" className="me wrap" aria-label="About Mahesh Sindam">
      <Reveal>
        <div className="me-grid">
          <div className="me-photo-wrap">
            <img
              src={aboutPhoto}
              alt="Mahesh Sindam portrait — Embedded Systems and Software Engineer"
              width={800}
              height={800}
              loading="lazy"
              decoding="async"
            />
          </div>

          <div>
            <div className="mono text-xs uppercase tracking-wider text-[#6e6a63] mb-4">
              About
            </div>

            <h2 className="h2">
              {PROFILE.aboutHeadingStart}
              <span className="dim2">{PROFILE.aboutHeadingMuted}</span>
            </h2>

            <p className="mt-6 text-base sm:text-lg text-[#2a2927] leading-relaxed max-w-[56ch]">
              {PROFILE.aboutParagraph}
            </p>

            <div className="mt-8 pt-6 border-t border-[#0e0e0e]/12 grid sm:grid-cols-2 gap-6">
              <div>
                <div className="mono text-xs uppercase tracking-wider text-[#6e6a63] mb-2.5">
                  Languages
                </div>
                <div className="flex flex-wrap gap-2">
                  {PROFILE.languages.map((lang) => (
                    <span
                      key={lang}
                      className="px-3 py-1.5 rounded-full bg-white border border-[#0e0e0e]/12 text-xs font-medium"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="mono text-xs uppercase tracking-wider text-[#6e6a63] mb-2.5">
                  Interests
                </div>
                <div className="flex flex-wrap gap-2">
                  {PROFILE.interests.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-full bg-white border border-[#0e0e0e]/12 text-xs font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
