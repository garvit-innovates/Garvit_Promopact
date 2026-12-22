import { HeroSection } from "@/components/home/HeroSection";
import { CapabilitiesStrip } from "@/components/home/CapabilitiesStrip";
import { QualityBanner } from "@/components/home/QualityBanner";
import { AboutPreview } from "@/components/home/AboutPreview";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { ManufacturingPreview } from "@/components/home/ManufacturingPreview";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { MarqueeStrip } from "@/components/home/MarqueeStrip";
import { BrandsPreview } from "@/components/home/BrandsPreview";
import { EnquiryCTAs } from "@/components/home/EnquiryCTAs";

export function HomePage() {
  return (
    <>
      <HeroSection />
      <CapabilitiesStrip />
      <QualityBanner />
      <AboutPreview />
      <FeaturedProducts />
      <ManufacturingPreview />
      <WhyChooseUs />
      <MarqueeStrip />
      <BrandsPreview />
      <EnquiryCTAs />
    </>
  );
}
