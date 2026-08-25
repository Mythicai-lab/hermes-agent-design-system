const metrics = [
  { n: "1.2M", l: "tasks completed", s: "this month, across all installs" },
  { n: "84%", l: "first-try success", s: "tasks closed without an edit" },
  { n: "47", l: "tools integrated", s: "first-party, audited weekly" },
  { n: "12", l: "personas shipped", s: "from research to ops" },
  { n: "0", l: "data leaves you", s: "self-hosted, end to end" },
  { n: "256k", l: "context window", s: "with persistent memory beyond it" },
];

export function Metrics() {
  return (
    <section className="relative border-y border-[#1a1814]/15 bg-[#d9cdb1] px-[26px] py-[100px] sm:px-[44px]">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-[44px] flex flex-col gap-[14px] md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-[clamp(36px,5vw,64px)] font-light leading-[0.95] tracking-[-0.01em] text-[#1a1814]">
            The numbers,
            <span className="italic"> honestly.</span>
          </h2>
          <span className="font-mono text-[11px] text-[#1a1814]/50">
            last updated: today, 09:14 utc
          </span>
        </div>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[4px] border border-[#1a1814]/15 bg-[#1a1814]/5 lg:grid-cols-3">
          {metrics.map((m) => (
            <div
              key={m.l}
              className="group relative flex flex-col gap-[10px] bg-[#d9cdb1] p-[28px] transition hover:bg-white/35"
            >
              <div className="font-display text-[clamp(48px,6vw,80px)] font-extralight leading-none tracking-[-0.02em] text-[#1a1814]">
                {m.n}
              </div>
              <div className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#1a1814]/85">
                {m.l}
              </div>
              <div className="text-[12px] text-[#1a1814]/55">{m.s}</div>
              <div className="absolute right-4 top-4 font-mono text-[10px] text-[#1a1814]/25">
                ↗
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
