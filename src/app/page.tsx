import Navbar from '@/components/sections/Navbar';
import HeroSection from '@/components/sections/HeroSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import CertificatesSection from '@/components/sections/CertificatesSection';
import GallerySection from '@/components/sections/GallerySection';
import FooterSection from '@/components/sections/FooterSection';
import ScrollSignalPath from '@/components/ui/ScrollSignalPath';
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
        <ScrollSignalPath>
          <ProjectsSection />
          <ExperienceSection />
          <CertificatesSection />
          <GallerySection />
          <FooterSection />
        </ScrollSignalPath>
      </main>
    </div>
  );
}
