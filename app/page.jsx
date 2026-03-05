import { Navigation } from '@/components/navigation';
import { HeroSection } from '@/components/hero-section';
import { AnimatedFeaturedProduct } from '@/components/animated-featured-product';
import { Animated3DCarousel } from '@/components/animated-3d-carousel';
import { AboutPreview } from '@/components/about-preview';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <>
      <Navigation />
      <HeroSection />
      <AnimatedFeaturedProduct />
      <Animated3DCarousel />
      <AboutPreview />
      <Footer />
    </>
  );
}
