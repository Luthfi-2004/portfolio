'use client';

import { useMemo, type ReactNode } from 'react';
import { Server } from 'lucide-react';
import {
  SiPython,
  SiPytorch,
  SiOpencv,
  SiDocker,
  SiFlask,
  SiPhp,
  SiLaravel,
  SiReact,
  SiNextdotjs,
  SiGo,
  SiMysql,
  SiPostgresql,
  SiYolo,
  SiRaspberrypi,
  SiCodeigniter,
  SiExpress,
} from 'react-icons/si';
import LogoLoop, { type LogoItem } from '@/components/reactbits/LogoLoop';
import { ScrollTimeline, type TimelineItem } from '@/components/ui/scroll-timeline';
import { experiences } from '@/data/portfolio';

const STACK_ICON_MAP: Record<string, ReactNode> = {
  Python: <SiPython />,
  PyTorch: <SiPytorch />,
  YOLO: <SiYolo />,
  OpenCV: <SiOpencv />,
  Docker: <SiDocker />,
  Flask: <SiFlask />,
  PHP: <SiPhp />,
  Laravel: <SiLaravel />,
  MySQL: <SiMysql />,
  'ERP Integration': <Server className="h-[18px] w-[18px]" />,
  'Raspberry Pi': <SiRaspberrypi />,
  CodeIgniter: <SiCodeigniter />,
  React: <SiReact />,
  'Express.js': <SiExpress />,
};

const ERA_THEMES: Array<
  Pick<TimelineItem, 'year' | 'background' | 'foreground' | 'mutedForeground' | 'borderColor' | 'pillBackground'>
> = [
  {
    year: '2026',
    background: '#09090b',
    foreground: '#f6f8ff',
    mutedForeground: '#a1a1aa',
    borderColor: 'rgba(255, 255, 255, 0.14)',
    pillBackground: 'rgba(255, 255, 255, 0.04)',
  },
  {
    year: '2025',
    background: '#0b1224',
    foreground: '#f6f8ff',
    mutedForeground: '#a5d8ff',
    borderColor: 'rgba(165, 216, 255, 0.22)',
    pillBackground: 'rgba(165, 216, 255, 0.06)',
  },
  {
    year: '2024',
    background: '#e4e4e7',
    foreground: '#050505',
    mutedForeground: '#3f3f46',
    borderColor: 'rgba(5, 5, 5, 0.18)',
    pillBackground: 'rgba(5, 5, 5, 0.05)',
  },
];

export default function ExperienceSection() {
  const timelineItems: TimelineItem[] = useMemo(
    () =>
      experiences.map((exp, idx) => {
        const theme = ERA_THEMES[idx] ?? ERA_THEMES[0];
        return {
          year: theme.year,
          title: exp.role,
          subtitle: `${exp.company} / ${exp.period}`,
          meta: `${exp.location} / ${exp.focus}`,
          points: exp.points,
          stack: exp.stack.map(tool => ({
            label: tool,
            icon: STACK_ICON_MAP[tool],
          })),
          background: theme.background,
          foreground: theme.foreground,
          mutedForeground: theme.mutedForeground,
          borderColor: theme.borderColor,
          pillBackground: theme.pillBackground,
        };
      }),
    []
  );

  const stackLogos: LogoItem[] = useMemo(
    () => [
      { node: <SiPython />, title: 'Python' },
      { node: <SiPytorch />, title: 'PyTorch' },
      { node: <SiOpencv />, title: 'OpenCV' },
      { node: <SiDocker />, title: 'Docker' },
      { node: <SiFlask />, title: 'Flask' },
      { node: <SiPhp />, title: 'PHP' },
      { node: <SiLaravel />, title: 'Laravel' },
      { node: <SiReact />, title: 'React' },
      { node: <SiNextdotjs />, title: 'Next.js' },
      { node: <SiGo />, title: 'Go' },
      { node: <SiMysql />, title: 'MySQL' },
      { node: <SiPostgresql />, title: 'PostgreSQL' },
    ],
    []
  );

  return (
    <section id="experience" className="relative w-full border-t border-white/[0.09]">
      <h2 className="sr-only">Industrial Track Record</h2>

      <ScrollTimeline
        items={timelineItems}
        scrollPerItem={165}
        holdRatio={0.34}
        endHoldVh={75}
        rotationAmount={82}
        easing="easeInOutCubic"
        sectionLabel="Experience"
        ariaLabel="Industrial experience timeline"
      />

      {/* Full-bleed edge-to-edge LogoLoop marquee across 100% viewport width. */}
      <div className="w-full border-y border-white/[0.1] bg-[#08080a] py-7 text-[#e4e4e7]">
        <LogoLoop
          logos={stackLogos}
          speed={52}
          direction="left"
          logoHeight={26}
          gap={56}
          pauseOnHover={true}
          fadeOut={true}
          fadeOutColor="#050505"
          scaleOnHover={true}
          labels="inline"
          draggable={true}
          ariaLabel="Core engineering technologies"
        />
      </div>
    </section>
  );
}
