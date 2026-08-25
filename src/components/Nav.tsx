import { useEffect, useState } from "react";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const utc = now.toUTCString().slice(17, 25);
      setTime(utc);
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#1a1814]/10 bg-[#e8dfc9]/85 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[60px] max-w-[1440px] items-center justify-between px-[26px] sm:px-[44px]">
        <a
          href="#"
          className="group flex items-center gap-[10px] font-display text-[22px] font-light tracking-tight"
        >
          <span className="relative flex h-[26px] w-[26px] items-center justify-center">
            <span className="absolute inset-0 rounded-full bg-[#1a1814]/15" />
            <span className="relative h-[10px] w-[10px] rounded-full bg-[#1a1814] animate-pulse-dot" />
          </span>
          <span className="text-[#1a1814]">Hermes</span>
          <span className="font-mono text-[10px] text-[#1a1814]/40">/v0.4</span>
        </a>

        <nav className="hidden items-center gap-[26px] md:flex">
          {[
            ["Capabilities", "#capabilities"],
            ["Showcase", "#showcase"],
            ["Pricing", "#pricing"],
            ["Manifesto", "#manifesto"],
            ["Docs", "#docs"],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="group relative font-mono text-[12px] uppercase tracking-[0.08em] text-[#1a1814]/70 transition hover:text-[#1a1814]"
            >
              {label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#1a1814] transition-all group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-[14px]">
          <span className="hidden font-mono text-[11px] text-[#1a1814]/40 lg:block">
            UTC {time}
          </span>
          <a
            href="#"
            className="hidden items-center gap-[6px] rounded-[4px] border border-[#1a1814]/20 px-[12px] py-[7px] font-mono text-[11px] text-[#1a1814]/80 transition hover:border-[#1a1814] hover:text-[#1a1814] sm:flex"
          >
            <span className="h-[6px] w-[6px] rounded-full bg-[#1a1814] animate-pulse-dot" />
            status: online
          </a>
          <a href="#cta" className="btn-primary">
            Get Hermes
          </a>
        </div>
      </div>
    </header>
  );
}
