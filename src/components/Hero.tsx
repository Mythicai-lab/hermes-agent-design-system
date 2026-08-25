import { useEffect, useState } from "react";

const rotating = ["grows", "learns", "adapts", "evolves", "thinks"];

export function Hero() {
  const [word, setWord] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const id = setInterval(
      () => setWord((w) => (w + 1) % rotating.length),
      2200
    );
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 24,
        y: (e.clientY / window.innerHeight - 0.5) * 24,
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section className="relative isolate min-h-[100vh] overflow-hidden pt-[88px]">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(26,24,20,0.10), transparent 60%)",
        }}
      />
      <div
        className="absolute -left-[20%] top-[10%] h-[60vh] w-[60vh] rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(217,205,177,0.9), transparent 60%)",
          transform: `translate(${mouse.x * 1.4}px, ${mouse.y * 1.4}px)`,
        }}
      />
      <div
        className="absolute -right-[15%] bottom-[10%] h-[50vh] w-[50vh] rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(180,165,130,0.7), transparent 60%)",
          transform: `translate(${mouse.x * -1.2}px, ${mouse.y * -1.2}px)`,
        }}
      />

      <div className="relative mx-auto flex max-w-[1440px] items-center justify-between px-[26px] py-[14px] font-mono text-[11px] text-[#1a1814]/55 sm:px-[44px]">
        <div className="flex items-center gap-[18px]">
          <span className="flex items-center gap-[6px]">
            <span className="h-[6px] w-[6px] rounded-full bg-[#1a1814] animate-pulse-dot" />
            hermes_002 // build_stable
          </span>
          <span className="hidden sm:inline">lat 12ms · region us-east</span>
        </div>
        <div className="hidden items-center gap-[18px] md:flex">
          <span>scroll</span>
          <span className="h-px w-[60px] bg-[#1a1814]/20" />
          <span className="text-[#1a1814]">↓ 01 / 09</span>
        </div>
      </div>

      <div className="relative mx-auto max-w-[1440px] px-[26px] sm:px-[44px]">
        <div className="mb-[28px] flex items-center gap-[12px] font-mono text-[12px] text-[#1a1814]/65">
          <span className="text-[#1a1814]">[002]</span>
          <span className="h-px w-[40px] bg-[#1a1814]/30" />
          <span>The agent that</span>
        </div>

        <h1 className="font-display font-extralight leading-[0.92] tracking-[-0.02em] text-[#1a1814]">
          <span className="block text-[clamp(64px,12vw,180px)]">The agent</span>
          <span className="block text-[clamp(64px,12vw,180px)]">
            that{" "}
            <span className="relative inline-block italic">
              <span
                key={word}
                className="inline-block"
                style={{ animation: "fade 0.5s ease" }}
              >
                {rotating[word]}
              </span>
              <svg
                className="absolute -bottom-2 left-0 h-[10px] w-full"
                viewBox="0 0 200 10"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 6 Q 50 0 100 5 T 200 4"
                  stroke="#a07a52"
                  strokeWidth="1.5"
                  fill="none"
                />
              </svg>
            </span>
          </span>
          <span className="block text-[clamp(64px,12vw,180px)]">with you.</span>
        </h1>

        <div className="mt-[44px] grid grid-cols-1 gap-[44px] lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="max-w-[440px] text-[16px] leading-[1.6] text-[#1a1814]/70">
              A self-improving assistant that lives on your machine, learns your
              routines, writes the code you don't want to, and quietly takes
              the boring parts of your day off your plate.
            </p>

            <div className="mt-[32px] flex flex-wrap items-center gap-[12px]">
              <a href="#cta" className="btn-primary flex items-center gap-[10px]">
                <span>Install desktop app</span>
                <span>→</span>
              </a>
              <a href="#" className="btn-ghost flex items-center gap-[10px]">
                <span>Download for Windows</span>
              </a>
            </div>

            <div className="mt-[26px] flex flex-col gap-[10px] font-mono text-[12px] text-[#1a1814]/65">
              <span>Install via terminal</span>
              <code className="flex items-center gap-[10px] rounded-[4px] border border-[#1a1814]/20 bg-[#1a1814]/[0.04] px-[14px] py-[10px] text-[12px] text-[#1a1814]">
                <span className="text-[#1a1814]/40">$</span>
                <span>curl -fsSL https://hermes-agent.nousresearch.com | sh</span>
              </code>
            </div>
          </div>

          <div className="relative lg:col-span-7">
            <div className="relative ml-auto h-[340px] max-w-[540px] overflow-hidden rounded-[4px] border border-[#1a1814]/15 bg-white/40 backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-[#1a1814]/10 px-[14px] py-[10px] font-mono text-[10px] text-[#1a1814]/45">
                <div className="flex items-center gap-[6px]">
                  <span className="h-[8px] w-[8px] rounded-full bg-[#1a1814]/20" />
                  <span className="h-[8px] w-[8px] rounded-full bg-[#1a1814]/20" />
                  <span className="h-[8px] w-[8px] rounded-full bg-[#1a1814]" />
                </div>
                <span>hermes — runtime</span>
                <span>v0.4.2</span>
              </div>
              <div className="grid grid-cols-2 gap-px bg-[#1a1814]/5">
                {[
                  { k: "model", v: "hermes-2-pro", c: "#1a1814" },
                  { k: "memory", v: "256k ctx · persistent", c: "#1a1814" },
                  { k: "tools", v: "47 active", c: "#1a1814" },
                  { k: "skills", v: "12 learned", c: "#1a1814" },
                  { k: "uptime", v: "99.97%", c: "#1a1814" },
                  { k: "your_tz", v: "PST · utc-8", c: "#1a1814" },
                ].map((row) => (
                  <div
                    key={row.k}
                    className="flex items-center justify-between bg-[#e8dfc9] px-[14px] py-[12px]"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#1a1814]/45">
                      {row.k}
                    </span>
                    <span
                      className="font-mono text-[12px]"
                      style={{ color: row.c }}
                    >
                      {row.v}
                    </span>
                  </div>
                ))}
              </div>
              <div className="border-t border-[#1a1814]/10 px-[14px] py-[12px]">
                <div className="flex items-center gap-[8px] font-mono text-[10px] text-[#1a1814]/45">
                  <span className="h-[6px] w-[6px] rounded-full bg-[#1a1814] animate-pulse-dot" />
                  now thinking
                </div>
                <div className="mt-[8px] font-mono text-[12px] text-[#1a1814]/85">
                  ↳ optimizing your weekly report draft. 1 of 4 tasks.
                </div>
                <div className="mt-[8px] flex gap-[3px]">
                  {Array.from({ length: 28 }).map((_, i) => (
                    <span
                      key={i}
                      className="h-[6px] flex-1 rounded-sm bg-[#1a1814]"
                      style={{ opacity: i < 12 ? 0.85 : 0.15 }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div
              className="absolute -bottom-6 -left-6 hidden h-[120px] w-[220px] rounded-[4px] border border-[#1a1814] bg-[#a07a52] p-[14px] text-[#e8dfc9] sm:block"
              style={{
                transform: `translate(${mouse.x * -0.8}px, ${mouse.y * -0.8}px)`,
              }}
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.1em] opacity-70">
                today, 09:14
              </div>
              <div className="mt-[6px] font-display text-[20px] font-light leading-[1.1]">
                drafted 4 emails,
                <br />
                booked 2 meetings,
                <br />
                ran the build.
              </div>
            </div>
          </div>
        </div>

        <div className="mt-[60px] grid grid-cols-2 gap-[18px] border-t border-[#1a1814]/10 pt-[18px] font-mono text-[11px] text-[#1a1814]/50 sm:grid-cols-4">
          {[
            ["01", "self-hosted", "your machine, your data"],
            ["02", "open weights", "auditable & inspectable"],
            ["03", "tool native", "47 tools, growing"],
            ["04", "memory that lasts", "persistent across sessions"],
          ].map(([n, t, d]) => (
            <div key={n} className="flex flex-col gap-[4px]">
              <span className="text-[#1a1814]">{n}</span>
              <span className="text-[13px] text-[#1a1814]/85">{t}</span>
              <span className="text-[10px] text-[#1a1814]/45">{d}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fade {
          0% { opacity: 0; transform: translateY(8px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
