import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Features } from "./components/Features";
import { Terminal } from "./components/Terminal";
import { Capabilities } from "./components/Capabilities";
import { Showcase } from "./components/Showcase";
import { Metrics } from "./components/Metrics";
import { Pricing } from "./components/Pricing";
import { Manifesto } from "./components/Manifesto";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";
import { Cursor } from "./components/Cursor";

export default function App() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#e8dfc9] text-[#1a1814]">
      <Cursor />
      <Nav />
      <main className="relative">
        <Hero />
        <Marquee />
        <Features />
        <Terminal />
        <Capabilities />
        <Showcase />
        <Metrics />
        <Manifesto />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
