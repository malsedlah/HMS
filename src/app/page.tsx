import { HeroSection } from '@/components/home/hero-section';
import { PainPromiseSection } from '@/components/home/pain-promise-section';
import { FeatureGrid } from '@/components/home/feature-grid';
import { KpiBand } from '@/components/home/kpi-band';
import { HowItWorks } from '@/components/home/how-it-works';
import { TestimonialCarousel } from '@/components/home/testimonial-carousel';
import { FaqSection } from '@/components/home/faq-section';
import { CTASection } from '@/components/home/cta-section';

export default function Home() {
  return (
    <>
      <HeroSection />
      <PainPromiseSection />
      <FeatureGrid />
      <KpiBand />
      <HowItWorks />
      <TestimonialCarousel />
      <FaqSection />
      <CTASection />
    </>
  );
}
