const skills = [
  { name: "code.search", level: 96, cat: "code" },
  { name: "code.refactor", level: 92, cat: "code" },
  { name: "code.test", level: 88, cat: "code" },
  { name: "code.review", level: 94, cat: "code" },
  { name: "docs.write", level: 91, cat: "write" },
  { name: "docs.summarize", level: 95, cat: "write" },
  { name: "data.query", level: 89, cat: "data" },
  { name: "data.visualize", level: 84, cat: "data" },
  { name: "schedule.draft", level: 93, cat: "ops" },
  { name: "ops.triage", level: 90, cat: "ops" },
  { name: "browser.act", level: 87, cat: "act" },
  { name: "shell.run", level: 97, cat: "act" },
];

const categories: Record<string, string> = {
  code: "#1a1814",
  write: "#1a1814",
  data: "#6b6558",
  ops: "#1a1814",
  act: "#1a1814",
};

export function Capabilities() {
  return (
    <section className="relative border-y border-[#1a1814]/15 bg-[#d9cdb1] px-[26px] py-[120px] sm:px-[44px]">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="relative mx-auto max-w-[1440px]">
        <div className="mb-[60px] grid grid-cols-1 gap-[26px] md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="mb-[18px] flex items-center gap-[10px] font-mono text-[11px] text-[#1a1814]/55">
              <span className="text-[#1a1814]">[005]</span>
              <span className="h-px w-[40px] bg-[#1a1814]/30" />
              <span>capability matrix / v0.4.2</span>
            </div>
            <h2 className="font-display text-[clamp(40px,6vw,80px)] font-light leading-[0.95] tracking-[-0.01em] text-[#1a1814]">
              A small,
              <br />
              <span className="italic">honest</span> skill set.
            </h2>
          </div>
          <div className="md:col-span-5 md:pt-[60px]">
            <p className="max-w-[380px] text-[14px] leading-[1.6] text-[#1a1814]/60">
              Every skill you see here ships in the open-source core. New ones
              arrive weekly via community recipes, each reviewed and graded on
              the same public benchmark.
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-[4px] border border-[#1a1814]/15 bg-white/30 backdrop-blur-md">
          <div className="grid grid-cols-12 border-b border-[#1a1814]/15 px-[22px] py-[12px] font-mono text-[10px] uppercase tracking-[0.1em] text-[#1a1814]/45">
            <div className="col-span-5">skill</div>
            <div className="col-span-2">category</div>
            <div className="col-span-4">benchmark</div>
            <div className="col-span-1 text-right">score</div>
          </div>
          {skills.map((s) => (
            <div
              key={s.name}
              className="group grid grid-cols-12 items-center border-b border-[#1a1814]/8 px-[22px] py-[14px] text-[13px] transition last:border-b-0 hover:bg-white/40"
            >
              <div className="col-span-5 font-mono text-[#1a1814]/85">
                {s.name}
              </div>
              <div className="col-span-2">
                <span
                  className="rounded-full border px-[8px] py-[2px] font-mono text-[10px] uppercase tracking-[0.1em]"
                  style={{
                    borderColor: categories[s.cat],
                    color: categories[s.cat],
                  }}
                >
                  {s.cat}
                </span>
              </div>
              <div className="col-span-4 flex items-center gap-[10px]">
                <div className="relative h-[6px] flex-1 overflow-hidden rounded-full bg-[#1a1814]/8">
                  <div
                    className="absolute inset-y-0 left-0 rounded-full transition-all duration-1000"
                    style={{
                      width: `${s.level}%`,
                      background: categories[s.cat],
                      opacity: 0.85,
                    }}
                  />
                </div>
                <div className="relative h-[6px] w-[60px] overflow-hidden rounded-full bg-[#1a1814]/8">
                  <div
                    className="absolute inset-y-0 left-0 rounded-full bg-[#1a1814]/25"
                    style={{ width: `${Math.min(100, s.level + 4)}%` }}
                  />
                </div>
              </div>
              <div
                className="col-span-1 text-right font-mono text-[14px]"
                style={{ color: categories[s.cat] }}
              >
                {s.level}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-[26px] flex flex-col gap-[10px] font-mono text-[11px] text-[#1a1814]/50 sm:flex-row sm:items-center sm:justify-between">
          <span>
            benchmark: hermes_bench_v3 · 2,184 tasks · 7 domains · open-source
          </span>
          <a
            href="#"
            className="flex items-center gap-[6px] text-[#1a1814] hover:underline"
          >
            view full methodology <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
