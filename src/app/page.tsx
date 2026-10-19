import { BrandsStrip } from "@/components/sections/BrandsStrip";
import { CtaCard } from "@/components/sections/CtaCard";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { HowToOrder } from "@/components/sections/HowToOrder";
import { HowWeSupply } from "@/components/sections/HowWeSupply";
import { ReadyStock } from "@/components/sections/ReadyStock";
import { ShopByCategory } from "@/components/sections/ShopByCategory";
import { StatsBand } from "@/components/sections/StatsBand";
import { Testimonials } from "@/components/sections/Testimonials";
import { TopStrip } from "@/components/sections/TopStrip";
import { WhoWeAre } from "@/components/sections/WhoWeAre";
import { WhyAbm } from "@/components/sections/WhyAbm";

/** V4 Home — section order follows the "V4 · Home" artboard. */
export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-sm bg-ink px-4 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <TopStrip />
      <Header />
      <main id="main">
        <Hero />
        <BrandsStrip />
        <WhoWeAre />
        <StatsBand />
        <ShopByCategory />
        <ReadyStock />
        <HowWeSupply />
        <WhyAbm />
        <HowToOrder />
        <Testimonials />
        <Faq />
        <CtaCard />
      </main>
      <Footer />
    </>
  );
}
