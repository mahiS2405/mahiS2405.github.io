import { useState } from 'react';
import { FAQS, PROFILE } from '../data/portfolioData';
import { PillButton } from './ArrowButton';
import { Reveal } from './Reveal';

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="faq wrap" aria-label="Frequently asked questions">
      <Reveal>
        <div className="faq-grid">
          <div>
            <div className="mono text-xs uppercase tracking-wider text-[#6e6a63] mb-3">
              FAQ
            </div>
            <h2 className="h2">Questions, answered</h2>
            <p className="mt-4 text-base text-[#2a2927] max-w-[38ch]">
              Quick context on my embedded systems training, GitHub codebase verification, and engineering stack.
            </p>
            <div className="mt-6">
              <PillButton href={`mailto:${PROFILE.email}`} variant="dark">
                Write to me
              </PillButton>
            </div>
          </div>

          <div>
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.question} className={`faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                  >
                    <span>{item.question}</span>
                    <span className="faq-plus" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  <div className="faq-a-wrap">
                    <div className="faq-a-inner">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
