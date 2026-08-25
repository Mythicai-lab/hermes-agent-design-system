export function Manifesto() {
  return (
    <section id="manifesto" className="relative bg-[#1a1814] px-[26px] py-[140px] text-[#e8dfc9] sm:px-[44px]">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-[60px] flex flex-col gap-[18px] md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-[18px] flex items-center gap-[10px] font-mono text-[11px] text-[#e8dfc9]/55">
              <span className="text-[#c9a98a]">[008]</span>
              <span className="h-px w-[40px] bg-[#e8dfc9]/30" />
              <span>manifesto / why we built it</span>
            </div>
            <h2 className="font-display text-[clamp(40px,6.5vw,84px)] font-light leading-[0.95] tracking-[-0.02em]">
              We don't want
              <br />
              a <span className="italic">chatbot.</span>
            </h2>
          </div>
          <p className="max-w-[300px] font-mono text-[12px] text-[#e8dfc9]/55">
            three short beliefs, in plain type
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[44px] md:grid-cols-3">
          {[
            {
              n: "01",
              t: "Software should learn you, not the other way around.",
              b: "The next generation of tools will adapt to the person using them. We're starting with the assistant. The rest will follow.",
            },
            {
              n: "02",
              t: "The best agents are the ones you can read.",
              b: "Weights, prompts, memory, logs — all open, all inspectable. A black box you can't audit is a landlord, not a tool.",
            },
            {
              n: "03",
              t: "Your time is the only metric that matters.",
              b: "We measure ourselves in minutes returned, not tokens sold. If a feature doesn't save you one, it doesn't ship.",
            },
          ].map((m) => (
            <article key={m.n} className="flex flex-col gap-[16px] border-t border-[#e8dfc9]/20 pt-[22px]">
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#c9a98a]">
                {m.n}
              </span>
              <h3 className="font-display text-[clamp(24px,2.4vw,32px)] font-light leading-[1.15] tracking-[-0.01em]">
                {m.t}
              </h3>
              <p className="text-[15px] leading-[1.65] text-[#e8dfc9]/75">
                {m.b}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-[80px] flex items-end justify-between border-t border-[#e8dfc9]/20 pt-[26px]">
          <span className="font-display text-[clamp(20px,2vw,28px)] font-light italic">
            — the team, on a tuesday.
          </span>
          <span className="font-mono text-[11px] text-[#e8dfc9]/45">
            hermes-lab · san francisco & remote
          </span>
        </div>
      </div>
    </section>
  );
}
