import type { Metadata } from 'next';
import { Syne, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const syne = Syne({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-syne',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const title = 'Naman Rai — Full-Stack & Applied AI Engineer';
const description = 'Explore Naman Rai’s retail and ERP software, browser games and RepoRadar, an AI tool that helps developers understand unfamiliar codebases.';

export const metadata: Metadata = {
  title,
  description,
  keywords: ['Naman Rai', 'Full-stack development', 'Applied AI', 'TypeScript', 'Next.js', 'RepoRadar'],
  authors: [{ name: 'Naman Rai' }],
  openGraph: { title, description, type: 'website' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable} ${jetbrains.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
