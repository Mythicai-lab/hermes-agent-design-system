import { useState } from "react";

const platforms = [
  { id: "mac", label: "macOS", sub: "apple silicon · intel", cmd: "brew install hermes" },
  { id: "linux", label: "Linux", sub: "ubuntu · fedora · arch", cmd: "curl -fsSL https://hermes-agent.nousresearch.com | sh" },
  { id: "win", label: "Windows", sub: "win10 · win11 · wsl2", cmd: "iwr hermes-agent.nousresearch.com/install.ps1 | iex" },
];

export function CTA() {
  const [active, setActive] = useState("mac");
  const plat = platforms.find((p) => p.id === active)!;

  return (
    <section id="cta" className="relative overflow-hidden bg-[#e8dfc9] px-[26px] py-[140px] sm:px-[44px]">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div
        className="absolute left-1/2 top-1/2 h-[80vh] w-[80vh] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(26,24,20,0.18), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-[1100px]">
        <div className="mb-[40px] flex items-center gap-[10px] font-mono text-[11px] text-[#1a1814]/55">
          <span className="text-[#1a1814]">[009]</span>
          <span className="h-px w-[40px] bg-[#1a1814]/30" />
          <span>install / take it home</span>
        </div>

        <h2 className="font-display text-[clamp(56px,9vw,140px)] font-extralight leading-[0.9] tracking-[-0.02em] text-[#1a1814]">
          Put it on
          <br />
          your <span className="italic">machine.</span>
        </h2>

        <p className="mt-[26px] max-w-[480px] text-[16px] leading-[1.6] text-[#1a1814]/70">
          No account to start, no cloud to enable, no "pro plan" to unlock the
          one feature you actually want. One command. Two minutes. Then the
          first task.
        </p>

        <div className="mt-[44px] overflow-hidden rounded-[4px] border border-[#1a1814]/15 bg-white/35 backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-[#1a1814]/12 px-[22px] py-[12px]">
            <div className="flex gap-[6px]">
              {platforms.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setActive(p.id)}
                  className={`flex items-center gap-[10px] rounded-[4px] border px-[14px] py-[8px] font-mono text-[12px] transition ${
                    active === p.id
                      ? "border-[#1a1814] bg-[#1a1814]/10 text-[#1a1814]"
                      : "border-[#1a1814]/15 text-[#1a1814]/65 hover:border-[#1a1814]/40"
                  }`}
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em]">
                    {p.label}
                  </span>
                  <span className="hidden text-[10px] text-[#1a1814]/40 sm:inline">
                    {p.sub}
                  </span>
                </button>
              ))}
            </div>
            <span className="hidden font-mono text-[10px] text-[#1a1814]/45 sm:inline">
              v0.4.2 · 64mb
            </span>
          </div>
          <div className="px-[22px] py-[20px] font-mono text-[14px] text-[#1a1814]">
            <div className="flex items-center gap-[10px]">
              <span className="text-[#1a1814]/45">$</span>
              <span>{plat.cmd}</span>
            </div>
            <div className="mt-[10px] flex items-center gap-[6px] text-[11px] text-[#1a1814]/50">
              <span className="h-[6px] w-[6px] rounded-full bg-[#1a1814] animate-pulse-dot" />
              installs in ~30s · requires no admin on mac & linux
            </div>
          </div>
        </div>

        <div className="mt-[44px] flex flex-wrap items-center gap-[14px]">
          <a
            href="#"
            className="btn-primary flex items-center gap-[10px] px-[26px] py-[16px] text-[15px]"
          >
            Download for {plat.label}
            <span>→</span>
          </a>
          <a href="#" className="btn-ghost flex items-center gap-[10px]">
            <span>Read the docs</span>
            <span>↗</span>
          </a>
          <span className="ml-auto font-mono text-[11px] text-[#1a1814]/45">
            ⌘ open a github issue if anything breaks
          </span>
        </div>
      </div>
    </section>
  );
}
