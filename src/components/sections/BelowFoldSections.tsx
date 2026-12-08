'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import ScrollSignalPath from '@/components/ui/ScrollSignalPath';

const ProjectsSection = dynamic(() => import('@/components/sections/ProjectsSection'), {
  ssr: false,
});
const ExperienceSection = dynamic(() => import('@/components/sections/ExperienceSection'), {
  ssr: false,
});
const CertificatesSection = dynamic(() => import('@/components/sections/CertificatesSection'), {
  ssr: false,
});
const GallerySection = dynamic(() => import('@/components/sections/GallerySection'), {
  ssr: false,
});
const FooterSection = dynamic(() => import('@/components/sections/FooterSection'), {
  ssr: false,
});

interface LazySectionProps {
  id: string;
  minHeightClass: string;
  rootMargin?: string;
  children: ReactNode;
}

function LazySection({
  id,
  minHeightClass,
  rootMargin = '250px',
  children,
}: LazySectionProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (mounted) return;
    const node = hostRef.current;
    if (!node) return;

    const triggerMount = () => setMounted(true);

    if (window.location.hash === `#${id}` || typeof IntersectionObserver === 'undefined') {
      const raf = requestAnimationFrame(triggerMount);
      return () => cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          triggerMount();
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [id, mounted, rootMargin]);

  return (
    <div ref={hostRef} id={mounted ? undefined : id} className={mounted ? 'w-full' : minHeightClass}>
      {mounted ? children : null}
    </div>
  );
}

export default function BelowFoldSections() {
  return (
    <ScrollSignalPath>
      <LazySection id="projects" minHeightClass="min-h-[760px] w-full" rootMargin="40px">
        <ProjectsSection />
      </LazySection>
      <LazySection id="experience" minHeightClass="min-h-[900px] w-full">
        <ExperienceSection />
      </LazySection>
      <LazySection id="certificates" minHeightClass="min-h-[900px] w-full">
        <CertificatesSection />
      </LazySection>
      <LazySection id="gallery" minHeightClass="min-h-[620px] w-full">
        <GallerySection />
      </LazySection>
      <LazySection id="contact" minHeightClass="min-h-[420px] w-full">
        <FooterSection />
      </LazySection>
    </ScrollSignalPath>
  );
}
