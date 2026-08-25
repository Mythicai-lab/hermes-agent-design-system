const tiers = [
  {
    name: "Hobby",
    price: "0",
    cycle: "free, forever",
    desc: "For tinkerers, students, anyone running a few personal projects.",
    features: [
      "1 machine",
      "Local model, 8B",
      "20 first-party tools",
      "Community recipes",
      "Public roadmap",
    ],
    cta: "Download free",
    accent: false,
  },
  {
    name: "Pro",
    price: "24",
    cycle: "per month",
    desc: "For the person who has stopped opening the IDE without it.",
    features: [
      "3 machines, syncing",
      "Cloud model, 70B",
      "All 47 tools + early access",
      "Daily self-improvement",
      "Priority support, 4h",
    ],
    cta: "Start 14-day trial",
    accent: true,
  },
  {
    name: "Team",
    price: "18",
    cycle: "per seat / month",
    desc: "Shared memory, shared skills, shared silence in standups.",
    features: [
      "Unlimited machines",
      "Team memory & RBAC",
      "SSO + audit log",
      "Custom tool recipes",
      "Dedicated success, 1h",
    ],
    cta: "Book a walkthrough",
    accent: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative px-[26px] py-[120px] sm:px-[44px]">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-[60px] flex flex-col gap-[18px] md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-[18px] flex items-center gap-[10px] font-mono text-[11px] text-[#1a1814]/55">
              <span className="text-[#1a1814]">[007]</span>
              <span className="h-px w-[40px] bg-[#1a1814]/30" />
              <span>pricing / three sizes</span>
            </div>
            <h2 className="font-display text-[clamp(40px,6vw,80px)] font-light leading-[0.95] tracking-[-0.01em] text-[#1a1814]">
              Pay for what
              <br />
              <span className="italic">it actually does.</span>
            </h2>
          </div>
          <p className="max-w-[320px] text-[14px] leading-[1.6] text-[#1a1814]/60">
            No tokens, no surprise bills, no "pro plus enterprise plus custom
            quote." One number on the page, one number on the invoice.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[20px] lg:grid-cols-3">
          {tiers.map((t) => (
            <article
              key={t.name}
              className={`relative flex flex-col gap-[22px] rounded-[4px] border p-[32px] transition ${
                t.accent
                  ? "border-[#1a1814] bg-[#1a1814] text-[#e8dfc9]"
                  : "border-[#1a1814]/15 bg-white/30 text-[#1a1814] hover:border-[#1a1814]/40"
              }`}
            >
              {t.accent && (
                <span className="absolute -top-3 left-6 rounded-full bg-[#a07a52] px-[12px] py-[4px] font-mono text-[10px] uppercase tracking-[0.1em] text-[#e8dfc9]">
                  most picked
                </span>
              )}
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-[28px] font-light tracking-[-0.01em]">
                  {t.name}
                </h3>
                <span
                  className={`font-mono text-[11px] uppercase tracking-[0.08em] ${
                    t.accent ? "text-[#e8dfc9]/60" : "text-[#1a1814]/45"
                  }`}
                >
                  tier · {t.name.toLowerCase()}
                </span>
              </div>

              <div className="flex items-baseline gap-[8px]">
                <span className="font-display text-[clamp(56px,7vw,80px)] font-extralight leading-none tracking-[-0.03em]">
                  ${t.price}
                </span>
                <span
                  className={`font-mono text-[12px] ${
                    t.accent ? "text-[#e8dfc9]/75" : "text-[#1a1814]/60"
                  }`}
                >
                  {t.cycle}
                </span>
              </div>

              <p
                className={`text-[14px] leading-[1.6] ${
                  t.accent ? "text-[#e8dfc9]/80" : "text-[#1a1814]/65"
                }`}
              >
                {t.desc}
              </p>

              <ul
                className={`flex flex-col gap-[10px] border-t pt-[20px] text-[14px] ${
                  t.accent
                    ? "border-[#e8dfc9]/20 text-[#e8dfc9]"
                    : "border-[#1a1814]/12 text-[#1a1814]/80"
                }`}
              >
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-[10px]">
                    <span
                      className={`mt-[6px] inline-block h-[5px] w-[5px] flex-shrink-0 rounded-full ${
                        t.accent ? "bg-[#a07a52]" : "bg-[#1a1814]"
                      }`}
                    />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#cta"
                className={`mt-auto flex items-center justify-between rounded-[4px] px-[20px] py-[14px] text-[13px] font-bold uppercase tracking-[0.06em] transition ${
                  t.accent
                    ? "bg-[#a07a52] text-[#e8dfc9] hover:bg-[#b48a60]"
                    : "border border-[#1a1814]/25 text-[#1a1814] hover:border-[#1a1814] hover:bg-[#1a1814]/5"
                }`}
              >
                <span>{t.cta}</span>
                <span>→</span>
              </a>
            </article>
          ))}
        </div>

        <p className="mt-[30px] text-center font-mono text-[11px] text-[#1a1814]/50">
          students & non-profits: free, just ask · no card to start
        </p>
      </div>
    </section>
  );
}
