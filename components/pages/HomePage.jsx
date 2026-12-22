import { HeroSection } from "@/components/home/HeroSection";
import { AboutPreview } from "@/components/home/AboutPreview";
import { CapabilitiesStrip } from "@/components/home/CapabilitiesStrip";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { ManufacturingPreview } from "@/components/home/ManufacturingPreview";
import { QualityBanner } from "@/components/home/QualityBanner";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { MarqueeStrip } from "@/components/home/MarqueeStrip";
import { BrandsPreview } from "@/components/home/BrandsPreview";
import { EnquiryCTAs } from "@/components/home/EnquiryCTAs";

/**
 * Homepage following the 11-section architecture:
 * 1. Hero
 * 2. Company introduction (with key facts strip)
 * 3. Manufacturing expertise
 * 4. Six featured product categories
 * 5. Manufacturing process (6 stages)
 * 6. Quality commitment
 * 7. Why Choose Poonam Industries
 * 8. Brands and compatibility (+ subtle capability marquee)
 * 9. Business enquiry CTA
 * 10. Export enquiry CTA
 * 11. Premium footer (rendered in RootLayout)
 */
export function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutPreview />
      <CapabilitiesStrip />
      <FeaturedProducts />
      <ManufacturingPreview />
      <QualityBanner />
      <WhyChooseUs />
      <MarqueeStrip />
      <BrandsPreview />
      <EnquiryCTAs />
    </>
  );
}
