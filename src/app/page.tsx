import Navbar from '@/components/sections/Navbar';
import HeroSection from '@/components/sections/HeroSection';
import BelowFoldSections from '@/components/sections/BelowFoldSections';
import DoubleStairsPreloader from '@/components/ui/DoubleStairsPreloader';
import ContentProtection from '@/components/ui/ContentProtection';

export default function HomePage() {
  return (
    <div className="relative min-h-dvh w-full overflow-x-clip bg-[#050505] text-white">
      <ContentProtection />
      <DoubleStairsPreloader />
      <Navbar />
      <main id="main-content" className="w-full overflow-x-clip">
        <HeroSection />
        <BelowFoldSections />
      </main>
    </div>
  );
}
