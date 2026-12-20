import type { ProjectItem } from '../data/portfolioData';

interface ProjectVisualProps {
  project: ProjectItem;
  compact?: boolean;
}

export function ProjectVisual({ project, compact = false }: ProjectVisualProps) {
  // 1. Real Repository / Live App Screenshots (CRC Explainer & ME Store Manager)
  if (project.images && project.images.length > 0) {
    const isLightFrame = project.visualType === 'me-store';
    return (
      <div
        className="w-full h-full flex flex-col justify-between p-5 sm:p-7 relative overflow-hidden"
        style={{
          background: project.accentGradient,
          color: isLightFrame ? '#0e0e0e' : '#ffffff',
        }}
      >
        <div className="flex items-center justify-between gap-3 mb-4">
          <span
            className={`mono text-[11px] uppercase tracking-wider ${
              isLightFrame ? 'text-[#6e6a63]' : 'text-white/70'
            }`}
          >
            {isLightFrame ? 'Live Hosted App Capture' : 'Application Screenshot'}
          </span>
          <span
            className={`px-2.5 py-1 rounded-full mono text-[11px] ${
              isLightFrame ? 'bg-[#0e0e0e] text-white' : 'bg-white/12 text-white/90'
            }`}
          >
            {project.typeLabel}
          </span>
        </div>

        <div
          className={`rounded-xl overflow-hidden shadow-2xl border ${
            isLightFrame ? 'border-[#0e0e0e]/12 bg-white' : 'border-white/15 bg-[#0d1117]'
          }`}
        >
          <picture>
            <source srcSet={project.images[0].replace(/\.png$/i, '.webp')} type="image/webp" />
            <img
              src={project.images[0]}
              alt={`${project.title} screenshot — ${project.subtitle} by Mahesh Sindam`}
              width={project.visualType === 'me-store' ? 1024 : 1400}
              height={project.visualType === 'me-store' ? 640 : 1050}
              className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              loading="lazy"
              decoding="async"
            />
          </picture>
        </div>
      </div>
    );
  }

  // 2. EV ADAS System — Conceptual Architecture & Dual-Rate ECU Diagram
  if (project.visualType === 'ev-adas') {
    return (
      <div
        className="w-full h-full flex flex-col justify-between p-5 sm:p-7 text-white relative overflow-hidden"
        style={{ background: project.accentGradient }}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="mono text-[10.5px] uppercase tracking-wider text-white/75">
            Conceptual Architecture Diagram
          </span>
          <span className="px-2.5 py-1 rounded-full bg-white/15 mono text-[10.5px]">
            STM32F103C8T6
          </span>
        </div>

        {/* Visual Dual-Rate ECU + 3x HC-SR04 Ultrasonic Cone Composition */}
        <div className="my-4 rounded-2xl bg-[#072624]/85 border border-white/15 p-4 sm:p-5 space-y-4">
          <div className="grid grid-cols-3 gap-2 text-center">
            {['LEFT HC-SR04', 'FRONT HC-SR04', 'RIGHT HC-SR04'].map((sensor, idx) => (
              <div
                key={sensor}
                className={`rounded-lg p-2.5 border ${
                  idx === 1
                    ? 'border-[#ff4d1f]/70 bg-[#ff4d1f]/12'
                    : 'border-white/12 bg-white/5'
                }`}
              >
                <div className="mono text-[9.5px] text-white/70">50 ms SEQ</div>
                <div className="text-[11px] font-semibold mt-0.5">{sensor}</div>
              </div>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-2.5">
            <div className="rounded-xl bg-white/7 border border-white/12 p-3">
              <div className="mono text-[10px] text-[#5eead4]">100 Hz ECU LOOP</div>
              <div className="text-xs font-medium mt-1 text-white/90">
                Torque Modes · Euler Speed · Regen · SOC &amp; Thermal
              </div>
            </div>
            <div className="rounded-xl bg-white/7 border border-white/12 p-3">
              <div className="mono text-[10px] text-[#fda4af]">10 Hz ADAS ENGINE</div>
              <div className="text-xs font-medium mt-1 text-white/90">
                FCW · TTC · Blind-Spot · 300 ms Hysteresis
              </div>
            </div>
          </div>

          {/* 5-State Vehicle FSM Track */}
          <div className="pt-2 border-t border-white/10">
            <div className="mono text-[9.5px] text-white/60 mb-2">5-STATE VEHICLE FSM</div>
            <div className="flex flex-wrap gap-1.5">
              {['PARKED', 'READY', 'DRIVING', 'REGEN', 'FAULT'].map((state, idx) => (
                <span
                  key={state}
                  className={`px-2 py-0.5 rounded mono text-[10px] ${
                    idx === 2
                      ? 'bg-[#ff4d1f] text-white'
                      : 'bg-white/10 text-white/80'
                  }`}
                >
                  {state}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mono text-[11px] text-white/70">
          <span>USART1 115200 bps · 10 fps Python Cluster</span>
          <span>Case study →</span>
        </div>
      </div>
    );
  }

  // 3. MiniShell — One Restrained Authentic Terminal Capture
  if (project.visualType === 'minishell') {
    return (
      <div
        className="w-full h-full flex flex-col justify-between p-5 sm:p-7 text-white relative overflow-hidden"
        style={{ background: project.accentGradient }}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="mono text-[10.5px] uppercase tracking-wider text-white/60">
            CLI Session Excerpt
          </span>
          <span className="px-2.5 py-1 rounded-full bg-white/10 mono text-[10.5px]">
            POSIX C11
          </span>
        </div>

        <div className="my-4 rounded-xl bg-[#070708] border border-white/15 p-4 sm:p-5 font-mono text-xs leading-relaxed text-[#e5e5e5]">
          <div className="flex items-center gap-1.5 mb-3 opacity-60">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff4d1f]" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="ml-2 text-[10px] text-white/60">./minishell</span>
          </div>
          <div className="space-y-1.5">
            {(project.terminalPreview ?? []).map((line, i) => (
              <div key={i} className="whitespace-pre-wrap break-words">
                {line}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between mono text-[11px] text-white/60">
          <span>fork() · execvp() · pipe() · dup2()</span>
          <span>Case study →</span>
        </div>
      </div>
    );
  }

  // 4. Inverted Search — Readable 27-Bucket Hash-Table Structural Diagram
  if (project.visualType === 'inverted-search') {
    return (
      <div
        className="w-full h-full flex flex-col justify-between p-5 sm:p-7 text-[#0e0e0e] relative overflow-hidden"
        style={{ background: project.accentGradient }}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="mono text-[10.5px] uppercase tracking-wider text-[#6e6a63]">
            Conceptual Index Structure
          </span>
          <span className="px-2.5 py-1 rounded-full bg-[#0e0e0e] text-white mono text-[10.5px]">
            hash_t[27]
          </span>
        </div>

        <div className="my-4 space-y-2.5">
          {[
            { bucket: '[0] A', word: 'main_n: "alpha"', files: ['file1.txt (3)', 'file2.txt (1)'] },
            { bucket: '[12] M', word: 'main_n: "memory"', files: ['notes.txt (4)'] },
            { bucket: '[26] #', word: 'main_n: "0xFF"', files: ['spec.txt (2)'] },
          ].map((row) => (
            <div
              key={row.bucket}
              className="rounded-xl bg-white/85 border border-[#0e0e0e]/12 p-3 flex flex-wrap items-center gap-2 text-xs"
            >
              <span className="px-2 py-1 rounded bg-[#0e0e0e] text-white mono text-[10.5px] font-semibold">
                {row.bucket}
              </span>
              <span className="text-[#6e6a63]">→</span>
              <span className="px-2.5 py-1 rounded bg-[#ff4d1f]/12 border border-[#ff4d1f]/35 font-mono text-[11px] font-semibold text-[#bd5105]">
                {row.word}
              </span>
              {row.files.map((f) => (
                <span key={f} className="inline-flex items-center gap-1.5">
                  <span className="text-[#6e6a63]">→</span>
                  <span className="px-2 py-1 rounded bg-[#f4f2ee] border border-[#0e0e0e]/12 font-mono text-[10.5px]">
                    sub_n: {f}
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between mono text-[11px] text-[#6e6a63]">
          <span>A–Z + Non-Alpha Buckets · Backup Sync</span>
          <span>Case study →</span>
        </div>
      </div>
    );
  }

  // 5. SOS Safety Band — Conceptual Wearable Hardware & Twilio Alert Flow
  if (project.visualType === 'sos-band') {
    return (
      <div
        className="w-full h-full flex flex-col justify-between p-5 sm:p-7 text-white relative overflow-hidden"
        style={{ background: project.accentGradient }}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="mono text-[10.5px] uppercase tracking-wider text-white/75">
            Conceptual Hardware Pipeline
          </span>
          <span className="px-2.5 py-1 rounded-full bg-white/15 mono text-[10.5px]">
            ESP32 · Wearable
          </span>
        </div>

        <div className="my-4 grid gap-2.5">
          {[
            { step: '01 · INPUT', title: 'Wearable SOS Trigger', meta: 'Emergency distress activation' },
            { step: '02 · POSITION', title: 'GPS Module Calibration', meta: 'Parses live latitude / longitude fix' },
            { step: '03 · DISPATCH', title: 'ESP32 Wi-Fi → Twilio API', meta: 'Sends SMS alert with location to contacts' },
          ].map((node) => (
            <div
              key={node.step}
              className="rounded-xl bg-black/30 border border-white/15 p-3.5 flex items-center justify-between gap-3"
            >
              <div>
                <div className="mono text-[10px] text-[#fed7aa]">{node.step}</div>
                <div className="text-sm font-semibold mt-0.5">{node.title}</div>
                <div className="text-xs text-white/75 mt-0.5">{node.meta}</div>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff4d1f] shrink-0" />
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between mono text-[11px] text-white/75">
          <span>Embedded C · GPS · Wi-Fi HTTP</span>
          <span>Case study →</span>
        </div>
      </div>
    );
  }

  // 6. LSB Steganography — Conceptual 24-Bit BMP Pixel Bit-Packing Diagram
  if (project.visualType === 'steganography') {
    return (
      <div
        className="w-full h-full flex flex-col justify-between p-5 sm:p-7 text-white relative overflow-hidden"
        style={{ background: project.accentGradient }}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="mono text-[10.5px] uppercase tracking-wider text-white/70">
            Conceptual Bit-Packing Diagram
          </span>
          <span className="px-2.5 py-1 rounded-full bg-white/12 mono text-[10.5px]">
            24-bit BMP
          </span>
        </div>

        <div className="my-4 space-y-3">
          <div className="rounded-xl bg-white/8 border border-white/15 p-3 flex items-center justify-between">
            <span className="mono text-xs">BMP Header (54 bytes)</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 mono text-[10.5px]">
              Copied Intact
            </span>
          </div>

          <div className="rounded-xl bg-black/35 border border-white/15 p-3.5">
            <div className="mono text-[10px] text-white/60 mb-2">
              8 COVER PIXEL BYTES → 1 SECRET BYTE (LSB BIT 0)
            </div>
            <div className="grid grid-cols-4 gap-1.5 font-mono text-[11px]">
              {['1011010[0]', '1100101[0]', '0110110[1]', '1001100[0]', '1110010[0]', '0101010[0]', '1010101[1]', '1100110[1]'].map(
                (byte, idx) => (
                  <div
                    key={idx}
                    className="rounded bg-white/8 px-2 py-1.5 text-center border border-white/10"
                  >
                    <span className="text-white/65">{byte.slice(0, 7)}</span>
                    <span className="text-[#ff4d1f] font-bold">{byte.slice(8, 9)}</span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mono text-[11px] text-white/70">
          <span>Magic #* · .txt / .c / .sh · 4 KB Buffer</span>
          <span>Case study →</span>
        </div>
      </div>
    );
  }

  // 7. Archive Projects — Clean Concise Editorial Card Visual
  return (
    <div
      className="w-full h-full flex flex-col justify-between p-5 sm:p-6 relative overflow-hidden"
      style={{
        background: project.accentGradient,
        color: project.theme === 'stone' ? '#0e0e0e' : '#ffffff',
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={`mono text-[10.5px] uppercase tracking-wider ${
            project.theme === 'stone' ? 'text-[#0e0e0e]/65' : 'text-white/70'
          }`}
        >
          {project.category}
        </span>
        <span
          className={`px-2.5 py-1 rounded-full mono text-[10.5px] ${
            project.theme === 'stone' ? 'bg-[#0e0e0e]/10 text-[#0e0e0e]' : 'bg-white/12 text-white'
          }`}
        >
          {project.statValue}
        </span>
      </div>

      <div className={compact ? 'my-3' : 'my-5'}>
        <div className={`font-semibold tracking-tight ${compact ? 'text-xl' : 'text-2xl'}`}>
          {project.title}
        </div>
        <div
          className={`text-xs mt-1 ${
            project.theme === 'stone' ? 'text-[#0e0e0e]/75' : 'text-white/75'
          }`}
        >
          {project.subtitle}
        </div>
      </div>

      <div
        className={`flex items-center justify-between mono text-[11px] pt-3 border-t ${
          project.theme === 'stone'
            ? 'border-[#0e0e0e]/15 text-[#0e0e0e]/70'
            : 'border-white/15 text-white/70'
        }`}
      >
        <span>{project.typeLabel}</span>
        <span>Inspect →</span>
      </div>
    </div>
  );
}
