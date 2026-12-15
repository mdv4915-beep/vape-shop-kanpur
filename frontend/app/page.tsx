import { Header } from '@/components/sections/Header';
import { HeroSection } from '@/components/sections/HeroSection';
import { ProductCatalog } from '@/components/sections/ProductCatalog';
import { AboutSection } from '@/components/sections/AboutSection';
import { ReviewsSection } from '@/components/sections/ReviewsSection';
import { WhyChooseAndFaq } from '@/components/sections/WhyChooseAndFaq';
import { Footer } from '@/components/sections/Footer';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#060507] text-zinc-100">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ProductCatalog />
        <AboutSection />
        <ReviewsSection />
        <WhyChooseAndFaq />
      </main>
      <Footer />
    </div>
  );
}
