const items = [
  "self-improving",
  "memory: persistent",
  "tools: 47",
  "open weights",
  "your machine",
  "your data",
  "model-agnostic",
  "build_stable",
  "latency: 12ms",
  "v0.4.2",
];

export function Marquee() {
  return (
    <section className="relative border-y border-[#1a1814]/15 bg-[#e8dfc9] py-[26px]">
      <div className="overflow-hidden">
        <div className="flex w-max animate-marquee gap-[60px] whitespace-nowrap font-display text-[clamp(40px,8vw,120px)] font-extralight leading-none text-[#1a1814]/15">
          {[...items, ...items, ...items].map((item, i) => (
            <span key={i} className="flex items-center gap-[60px]">
              <span className="italic">{item}</span>
              <span className="text-[#1a1814]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
