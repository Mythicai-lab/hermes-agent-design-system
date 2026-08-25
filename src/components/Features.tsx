const features = [
  {
    n: "01",
    title: "Lives where you work",
    body: "Mac, Linux, Windows. A native app, not a browser tab. Always one shortcut away.",
    tag: "native",
  },
  {
    n: "02",
    title: "Remembers what matters",
    body: "Hermes builds a private memory of your projects, preferences, and the small things you keep re-explaining.",
    tag: "memory",
  },
  {
    n: "03",
    title: "Writes the boring code",
    body: "Boilerplate, migrations, tests, the SQL you keep forgetting. It drafts. You approve.",
    tag: "code",
  },
  {
    n: "04",
    title: "Talks to your tools",
    body: "47 first-party integrations — GitHub, Linear, Notion, your shell, your browser, your calendar.",
    tag: "tools",
  },
  {
    n: "05",
    title: "Improves while you sleep",
    body: "Every task makes it sharper. LoRA fine-tunes ship weekly. Your agent, your fork.",
    tag: "evolve",
  },
  {
    n: "06",
    title: "Yours, end to end",
    body: "Self-hosted. Open weights. Your keys, your keys. The cloud is a courtesy.",
    tag: "sovereign",
  },
];

export function Features() {
  return (
    <section id="capabilities" className="relative px-[26px] py-[120px] sm:px-[44px]">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-[60px] flex flex-col gap-[26px] md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-[18px] flex items-center gap-[10px] font-mono text-[11px] text-[#1a1814]/55">
              <span className="text-[#1a1814]">[003]</span>
              <span className="h-px w-[40px] bg-[#1a1814]/30" />
              <span>capabilities / what it does</span>
            </div>
            <h2 className="font-display text-[clamp(40px,6.5vw,84px)] font-light leading-[0.95] tracking-[-0.01em] text-[#1a1814]">
              Six things,
              <br />
              <span className="italic">done well.</span>
            </h2>
          </div>
          <p className="max-w-[320px] text-[14px] leading-[1.6] text-[#1a1814]/60">
            No kitchen sink. We built a small number of features and pushed
            each one past the point you'd expect from a personal agent.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-[#1a1814]/15 bg-[#1a1814]/5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <article
              key={f.n}
              className="group relative flex flex-col gap-[18px] bg-[#e8dfc9] p-[32px] transition hover:bg-white/40"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-[12px] text-[#1a1814]/40">
                  {f.n}
                </span>
                <span className="rounded-full border border-[#1a1814]/20 px-[10px] py-[3px] font-mono text-[10px] uppercase tracking-[0.1em] text-[#1a1814]/60 transition group-hover:border-[#1a1814] group-hover:text-[#1a1814]">
                  {f.tag}
                </span>
              </div>
              <h3 className="font-display text-[28px] font-light leading-[1.1] tracking-[-0.01em] text-[#1a1814]">
                {f.title}
              </h3>
              <p className="text-[14px] leading-[1.6] text-[#1a1814]/60">
                {f.body}
              </p>
              <div className="mt-auto flex items-center gap-[6px] font-mono text-[11px] text-[#1a1814]/45 transition group-hover:text-[#1a1814]">
                <span>explore</span>
                <span className="transition group-hover:translate-x-1">→</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
