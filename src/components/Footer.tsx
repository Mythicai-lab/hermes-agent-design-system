const cols = [
  {
    t: "Product",
    l: ["Download", "Pricing", "Changelog", "Roadmap", "Status", "Compare"],
  },
  {
    t: "Build",
    l: ["Docs", "API", "Recipes", "Open weights", "Benchmarks", "GitHub"],
  },
  {
    t: "Company",
    l: ["About", "Manifesto", "Careers", "Press kit", "Brand", "Contact"],
  },
  {
    t: "Legal",
    l: ["Privacy", "Security", "Terms", "License", "Responsible use", "Imprint"],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-[#1a1814]/15 bg-[#d9cdb1] px-[26px] pt-[80px] pb-[40px] sm:px-[44px]">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-[60px] flex flex-col gap-[26px] md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-[clamp(40px,5.5vw,72px)] font-light leading-[0.95] tracking-[-0.01em] text-[#1a1814]">
              Talk to us.
            </h2>
            <p className="mt-[14px] max-w-[420px] text-[14px] text-[#1a1814]/65">
              A real human replies, within a day, in plain English. No
              auto-responders, no chatbots, no funnels.
            </p>
          </div>
          <a
            href="mailto:hi@hermes-agent.nousresearch.com"
            className="font-mono text-[14px] text-[#1a1814] hover:underline"
          >
            hi@hermes-agent.nousresearch.com →
          </a>
        </div>

        <div className="grid grid-cols-2 gap-[40px] border-t border-[#1a1814]/15 pt-[40px] sm:grid-cols-4">
          {cols.map((c) => (
            <div key={c.t}>
              <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#1a1814]/45">
                {c.t}
              </div>
              <ul className="mt-[14px] flex flex-col gap-[10px]">
                {c.l.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[14px] text-[#1a1814]/75 transition hover:text-[#1a1814]"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-[60px] flex flex-col gap-[18px] border-t border-[#1a1814]/15 pt-[26px] md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-[14px]">
            <span className="relative flex h-[28px] w-[28px] items-center justify-center">
              <span className="absolute inset-0 rounded-full bg-[#1a1814]/15" />
              <span className="relative h-[12px] w-[12px] rounded-full bg-[#1a1814] animate-pulse-dot" />
            </span>
            <span className="font-display text-[22px] font-light tracking-[-0.01em] text-[#1a1814]">
              Hermes
            </span>
            <span className="font-mono text-[11px] text-[#1a1814]/50">
              © 2026 nous research
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-[18px] font-mono text-[11px] text-[#1a1814]/55">
            <span className="flex items-center gap-[6px]">
              <span className="h-[6px] w-[6px] rounded-full bg-[#1a1814] animate-pulse-dot" />
              all systems · operational
            </span>
            <span>build · 7a3f2c1</span>
            <span>region · us-east-1</span>
            <span className="text-[#1a1814]/40">v0.4.2</span>
          </div>
        </div>

        <div className="mt-[30px] select-none overflow-hidden whitespace-nowrap font-display text-[clamp(80px,18vw,260px)] font-extralight leading-none tracking-[-0.04em] text-[#1a1814]/8">
          HERMES / HERMES
        </div>
      </div>
    </footer>
  );
}
