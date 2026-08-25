import { useEffect, useState } from "react";

const lines = [
  { p: "$", t: "hermes init ~/projects/acme", d: 600 },
  { p: "→", t: "scanning repo... 412 files, 11 services", d: 800 },
  { p: "→", t: "indexed memory: 14 prior sessions on this project", d: 600 },
  { p: "$", t: "hermes ask \"why is the stripe webhook flaking in prod?\"", d: 900 },
  { p: "→", t: "checking logs (last 24h)... 3 incidents, all at 14:00 UTC", d: 1000 },
  { p: "→", t: "hypothesis: rate-limit collision with /api/v2/users", d: 800 },
  { p: "→", t: "patch drafted.  diff in .hermes/patches/0001.diff", d: 800 },
  { p: "$", t: "hermes apply --review", d: 500 },
  { p: "✓", t: "tests pass · 14/14 · ready to commit", d: 600, ok: true },
];

export function Terminal() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count >= lines.length) return;
    const t = setTimeout(() => setCount((c) => c + 1), lines[count].d + 200);
    return () => clearTimeout(t);
  }, [count]);

  return (
    <section className="relative px-[26px] py-[80px] sm:px-[44px]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-[44px] lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="mb-[18px] flex items-center gap-[10px] font-mono text-[11px] text-[#1a1814]/55">
            <span className="text-[#1a1814]">[004]</span>
            <span className="h-px w-[40px] bg-[#1a1814]/30" />
            <span>demo / in the shell</span>
          </div>
          <h2 className="font-display text-[clamp(40px,5.5vw,72px)] font-light leading-[0.95] tracking-[-0.01em] text-[#1a1814]">
            One command.
            <br />
            <span className="italic">Real work.</span>
          </h2>
          <p className="mt-[26px] max-w-[380px] text-[14px] leading-[1.6] text-[#1a1814]/60">
            Hermes meets you in the terminal. No new tab, no new chat. It
            reads the project you already have open and gets to work in
            seconds.
          </p>
          <div className="mt-[32px] flex flex-col gap-[10px] font-mono text-[12px] text-[#1a1814]/65">
            <div className="flex items-center gap-[10px]">
              <span className="text-[#1a1814]">→</span>
              reads your repo
            </div>
            <div className="flex items-center gap-[10px]">
              <span className="text-[#1a1814]">→</span>
              runs your tests
            </div>
            <div className="flex items-center gap-[10px]">
              <span className="text-[#1a1814]">→</span>
              writes the diff
            </div>
            <div className="flex items-center gap-[10px]">
              <span className="text-[#1a1814]">→</span>
              waits for your review
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-[4px] border border-[#1a1814]/15 bg-[#1a1814]">
            <div className="flex items-center justify-between border-b border-white/10 px-[14px] py-[10px] font-mono text-[10px] text-white/40">
              <div className="flex items-center gap-[6px]">
                <span className="h-[8px] w-[8px] rounded-full bg-white/15" />
                <span className="h-[8px] w-[8px] rounded-full bg-white/15" />
                <span className="h-[8px] w-[8px] rounded-full bg-[#a07a52]" />
              </div>
              <span>~/projects/acme — hermes</span>
              <span className="flex items-center gap-[6px]">
                <span className="h-[6px] w-[6px] rounded-full bg-[#a07a52] animate-pulse-dot" />
                live
              </span>
            </div>
            <div className="min-h-[440px] px-[22px] py-[20px] font-mono text-[13px] leading-[1.85]">
              {lines.slice(0, count).map((l, i) => (
                <div
                  key={i}
                  className="flex items-start gap-[12px]"
                  style={{
                    color: l.ok
                      ? "#a07a52"
                      : l.p === "$"
                      ? "#f5f5f5"
                      : "#9a9485",
                  }}
                >
                  <span className="w-[14px] flex-shrink-0 text-white/30">
                    {l.p}
                  </span>
                  <span className="whitespace-pre-wrap">{l.t}</span>
                </div>
              ))}
              {count < lines.length && (
                <div className="mt-[6px] flex items-center gap-[6px] text-[#a07a52]">
                  <span className="h-[14px] w-[7px] bg-[#a07a52] animate-pulse" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
