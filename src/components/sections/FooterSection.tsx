'use client';

import { ArrowUp, ExternalLink, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import AnimatedContent from '@/components/reactbits/AnimatedContent';
import BlurText from '@/components/reactbits/BlurText';
import { contact, profile } from '@/data/portfolio';

export default function FooterSection() {
  return (
    <footer id="contact" className="relative w-full border-t border-white/[0.1] bg-transparent pt-20 pb-12 sm:pt-28 sm:pb-14">
      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        <AnimatedContent distance={24} duration={0.65} threshold={0.02}>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#a1a1aa]">Contact</p>
              <BlurText
                as="h2"
                text="Direct Engineering Inquiries"
                effect="blur"
                animateBy="words"
                direction="top"
                delay={90}
                stepDuration={0.34}
                blur={8}
                distance={24}
                focusOnHover={true}
                className="font-display mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl"
              />
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
                Open to technical collaborations in computer vision quality assurance, machine learning APIs, and
                industrial web digitalization.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="flex flex-col gap-3">
                <a
                  href={`mailto:${contact.email}`}
                  className="chrome-surface group flex min-h-[60px] items-center justify-between rounded-xl px-5 py-4 transition-colors hover:border-white/35"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <Mail size={20} className="shrink-0 text-white" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="m-0 text-sm font-semibold text-white">Email</p>
                      <p className="m-0 truncate font-mono text-xs text-[#a1a1aa]">{contact.email}</p>
                    </div>
                  </div>
                  <ExternalLink
                    size={16}
                    className="shrink-0 text-[#a1a1aa] transition-colors group-hover:text-white"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="chrome-surface group flex min-h-[60px] items-center justify-between rounded-xl px-5 py-4 transition-colors hover:border-white/35"
                >
                  <div className="flex items-center gap-3.5">
                    <FaGithub size={20} className="text-white" aria-hidden="true" />
                    <div>
                      <p className="m-0 text-sm font-semibold text-white">GitHub</p>
                      <p className="m-0 font-mono text-xs text-[#a1a1aa]">{contact.githubHandle}</p>
                    </div>
                  </div>
                  <ExternalLink
                    size={16}
                    className="text-[#a1a1aa] transition-colors group-hover:text-white"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="chrome-surface group flex min-h-[60px] items-center justify-between rounded-xl px-5 py-4 transition-colors hover:border-white/35"
                >
                  <div className="flex items-center gap-3.5">
                    <FaLinkedin size={20} className="text-white" aria-hidden="true" />
                    <div>
                      <p className="m-0 text-sm font-semibold text-white">LinkedIn</p>
                      <p className="m-0 font-mono text-xs text-[#a1a1aa]">{contact.linkedinHandle}</p>
                    </div>
                  </div>
                  <ExternalLink
                    size={16}
                    className="text-[#a1a1aa] transition-colors group-hover:text-white"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/[0.1] pt-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="font-display text-sm font-extrabold text-white">{profile.initials}</span>
              <span className="h-3.5 w-px bg-white/20" aria-hidden="true" />
              <p className="m-0 font-mono text-xs text-[#a1a1aa]">
                2026 {profile.name}. Built with Next.js &amp; TypeScript.
              </p>
            </div>

            <a
              href="#top"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-white/14 px-3.5 py-2 font-mono text-xs text-[#e4e4e7] transition-colors hover:border-white/40 hover:text-white"
            >
              <span>Back to Top</span>
              <ArrowUp size={14} aria-hidden="true" />
            </a>
          </div>
        </AnimatedContent>
      </div>
    </footer>
  );
}
