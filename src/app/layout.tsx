import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
  title: 'BeryNx Technologies | AI, Automation & Digital Transformation',
  description:
    'BeryNx Technologies is an enterprise technology consulting firm specializing in Artificial Intelligence, Intelligent Automation, Cloud Solutions, Enterprise Applications, Data & Analytics, and Managed Services.',
  keywords: [
    'Digital Transformation', 'Artificial Intelligence', 'Enterprise AI', 'Cloud Solutions',
    'Intelligent Automation', 'RPA', 'Microsoft Dynamics 365', 'Power Platform',
    'Data Analytics', 'Managed Services', 'Technology Consulting',
  ],
  authors: [{ name: 'BeryNx Technologies' }],
  openGraph: {
    title: 'BeryNx Technologies | AI, Automation & Digital Transformation',
    description: 'Transforming Businesses Through Intelligence, Innovation, and Technology',
    type: 'website',
    url: 'https://www.berynx.com',
    siteName: 'BeryNx Technologies',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BeryNx Technologies | AI, Automation & Digital Transformation',
    description: 'Transforming Businesses Through Intelligence, Innovation, and Technology',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
