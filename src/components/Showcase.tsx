const workflows = [
  {
    label: "morning brief",
    time: "08:00",
    body: "Hermes reads your calendar, the team Slack, and the open PRs. By the time you've poured coffee, the brief is sitting in your inbox — three things to know, two to do, one to ignore.",
    meta: ["calendar", "slack", "github", "gmail"],
  },
  {
    label: "the boring migration",
    time: "11:42",
    body: "You point it at the legacy Rails app. It maps the schema, writes the migration, generates the new models, runs both test suites side by side, and hands you a PR with a clean diff and a one-paragraph summary.",
    meta: ["ruby", "postgres", "tests", "pr"],
  },
  {
    label: "research → deck",
    time: "15:18",
    body: "Twenty PDFs, three Notion pages, a recorded call. Hermes synthesises a one-pager, drafts a twelve-slide deck in your house style, and queues it in your editor for a final pass.",
    meta: ["pdf", "notion", "transcripts", "slides"],
  },
];

export function Showcase() {
  return (
    <section id="showcase" className="relative px-[26px] py-[120px] sm:px-[44px]">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-[60px] flex flex-col gap-[18px] md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-[18px] flex items-center gap-[10px] font-mono text-[11px] text-[#1a1814]/55">
              <span className="text-[#1a1814]">[006]</span>
              <span className="h-px w-[40px] bg-[#1a1814]/30" />
              <span>workflows / in the wild</span>
            </div>
            <h2 className="font-display text-[clamp(40px,6vw,80px)] font-light leading-[0.95] tracking-[-0.01em] text-[#1a1814]">
              A day, in three
              <br />
              <span className="italic">small acts.</span>
            </h2>
          </div>
          <p className="max-w-[320px] font-mono text-[12px] text-[#1a1814]/50">
            Field notes from the first 10,000 installs. Every line here is a
            real task Hermes did, with permission, this week.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[26px] md:grid-cols-3">
          {workflows.map((w, i) => (
            <article
              key={w.label}
              className="group relative flex flex-col gap-[22px] overflow-hidden rounded-[4px] border border-[#1a1814]/15 bg-white/35 p-[28px] transition hover:border-[#1a1814]/50 hover:bg-white/55"
            >
              <div
                className="absolute -right-12 -top-12 h-[120px] w-[120px] rounded-full opacity-30 blur-2xl transition group-hover:opacity-50"
                style={{ background: "#c9a98a" }}
              />

              <header className="flex items-start justify-between">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#1a1814]/40">
                    log · entry {String(i + 1).padStart(3, "0")}
                  </div>
                  <h3 className="mt-[6px] font-display text-[26px] font-light leading-[1.1] tracking-[-0.01em] text-[#1a1814]">
                    {w.label}
                  </h3>
                </div>
                <span className="font-mono text-[11px] text-[#1a1814]">
                  {w.time}
                </span>
              </header>

              <p className="text-[14px] leading-[1.65] text-[#1a1814]/70">
                {w.body}
              </p>

              <div className="mt-auto flex flex-wrap gap-[6px]">
                {w.meta.map((m) => (
                  <span
                    key={m}
                    className="rounded-full border border-[#1a1814]/20 px-[8px] py-[3px] font-mono text-[10px] text-[#1a1814]/65 transition group-hover:border-[#1a1814]/40"
                  >
                    {m}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-[#1a1814]/10 pt-[14px] font-mono text-[11px]">
                <span className="text-[#1a1814]/45">
                  ~{Math.floor(8 + Math.random() * 22)} min saved
                </span>
                <span className="flex items-center gap-[6px] text-[#1a1814]/65 transition group-hover:text-[#1a1814]">
                  replay <span>→</span>
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-[60px] overflow-hidden rounded-[4px] border border-[#1a1814]/15 bg-white/30">
          <div className="flex items-center justify-between border-b border-[#1a1814]/12 px-[22px] py-[12px] font-mono text-[11px] text-[#1a1814]/45">
            <div className="flex items-center gap-[12px]">
              <div className="flex items-center gap-[6px]">
                <span className="h-[8px] w-[8px] rounded-full bg-[#1a1814]/20" />
                <span className="h-[8px] w-[8px] rounded-full bg-[#1a1814]/20" />
                <span className="h-[8px] w-[8px] rounded-full bg-[#1a1814]" />
              </div>
              <span>hermes — app</span>
            </div>
            <div className="flex items-center gap-[12px]">
              <span className="hidden sm:inline">projects · tasks · memory · logs</span>
              <span className="text-[#1a1814]">⌘K</span>
            </div>
          </div>
          <div className="grid grid-cols-12 min-h-[260px]">
            <aside className="col-span-3 hidden border-r border-[#1a1814]/12 p-[18px] sm:block">
              <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#1a1814]/40">
                projects
              </div>
              <div className="mt-[12px] flex flex-col gap-[6px]">
                {["acme · web", "acme · api", "side · note", "garden", "inbox"].map(
                  (p, i) => (
                    <div
                      key={p}
                      className={`flex items-center justify-between rounded-[3px] px-[10px] py-[6px] font-mono text-[12px] ${
                        i === 0
                          ? "bg-[#1a1814]/10 text-[#1a1814]"
                          : "text-[#1a1814]/60"
                      }`}
                    >
                      <span>{p}</span>
                      <span className="text-[10px] opacity-50">
                        {Math.floor(Math.random() * 9) + 1}
                      </span>
                    </div>
                  )
                )}
              </div>
            </aside>

            <main className="col-span-12 p-[22px] sm:col-span-6">
              <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#1a1814]/40">
                tasks · today
              </div>
              <div className="mt-[10px] flex flex-col gap-[8px]">
                {[
                  ["review stripe patch", "✓", "#1a1814"],
                  ["draft board update", "✓", "#1a1814"],
                  ["triage 14 issues", "…", "#6b6558"],
                  ["sched call with lin", "·", "#1a1814"],
                  ["write weekly memo", "·", "#1a1814"],
                ].map(([t, s, c]) => (
                  <div
                    key={t as string}
                    className="flex items-center gap-[10px] border-b border-[#1a1814]/8 py-[6px] text-[13px]"
                  >
                    <span
                      className="font-mono text-[14px]"
                      style={{ color: c as string }}
                    >
                      {s as string}
                    </span>
                    <span className="text-[#1a1814]/85">{t as string}</span>
                  </div>
                ))}
              </div>
            </main>

            <aside className="col-span-12 hidden border-l border-[#1a1814]/12 p-[18px] sm:col-span-3 sm:block">
              <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#1a1814]/40">
                memory · recents
              </div>
              <div className="mt-[10px] flex flex-col gap-[10px] text-[12px] text-[#1a1814]/65">
                <p>stripe uses idempotency keys; rotate on every retry</p>
                <p>lin prefers morning async; afternoons for calls</p>
                <p>deploys freeze on fridays after 14:00 utc</p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
