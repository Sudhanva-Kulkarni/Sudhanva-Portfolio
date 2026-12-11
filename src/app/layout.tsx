import type { Metadata } from 'next';
import { JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import 'remixicon/fonts/remixicon.css';
import { Cursor } from '@/components/ui/Cursor';
import { Preloader } from '@/components/ui/Preloader';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { profile } from '@/data/profile';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '700', '800'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: `${profile.name} | ${profile.roleTitle}`,
  description:
    'Sudhanva Kulkarni — Computer Science undergraduate & Full Stack Developer building tested, secure web applications with TypeScript, React.js, Next.js, and Node.js.',
  keywords: [
    'Sudhanva Kulkarni',
    'Full Stack Developer',
    'TypeScript',
    'React.js',
    'Next.js',
    'Node.js',
    'Express.js',
    'MongoDB',
    'KLE Technological University',
    'Portfolio',
  ],
  authors: [{ name: profile.name }],
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    url: profile.siteUrl,
    title: `${profile.name} | ${profile.roleTitle}`,
    description: profile.summary,
    siteName: profile.name,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${profile.name} | ${profile.roleTitle}`,
    description: profile.summary,
  },
  verification: {
    google: profile.googleSiteVerification,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    url: profile.siteUrl,
    jobTitle: profile.roleTitle,
    email: profile.email,
    sameAs: [profile.githubUrl, profile.linkedinUrl],
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="text-neo-black font-display antialiased selection:bg-neo-black selection:text-neo-yellow">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Preloader />
        <ProgressBar />
        <Cursor />
        {children}
      </body>
    </html>
  );
}
