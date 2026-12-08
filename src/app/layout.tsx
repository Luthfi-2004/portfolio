import type { Metadata, Viewport } from 'next';
import { Syne, Plus_Jakarta_Sans, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

// Syne carries architectural geometry for display headings; Jakarta keeps body prose crisp; IBM Plex Mono frames technical metadata.
const syne = Syne({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-syne',
  display: 'swap',
  preload: false,
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
  preload: false,
});

const ibmMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-ibm-mono',
  display: 'swap',
  preload: false,
});

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const metadata: Metadata = {
  title: 'Luthfi Rafananda Naufal | AI & Computer Vision Engineer',
  description:
    'Engineering portfolio of Luthfi Rafananda Naufal: computer vision QA pipelines, machine learning web applications, and industrial digitalization systems.',
  icons: {
    icon: [{ url: `${BASE_PATH}/favicon.svg`, type: 'image/svg+xml' }],
    shortcut: `${BASE_PATH}/favicon.svg`,
  },
};

export const viewport: Viewport = {
  themeColor: '#050505',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${syne.variable} ${jakarta.variable} ${ibmMono.variable}`}>
      <body className="bg-[#050505] text-white antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
