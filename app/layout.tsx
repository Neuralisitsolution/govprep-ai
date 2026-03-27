import type { Metadata } from 'next';
import { ThemeProvider } from '@/components/ThemeProvider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import NewsletterPopup from '@/components/NewsletterPopup';
import './globals.css';

export const metadata: Metadata = {
  title: 'GovPrep AI - AI-Powered Current Affairs for UPSC & Government Exams',
  description:
    'India\'s #1 AI-powered current affairs platform for UPSC, SSC, Banking & Railway exam preparation. Daily curated news analysis, quizzes, and exam-focused content.',
  keywords: [
    'UPSC current affairs',
    'government exam preparation',
    'daily current affairs',
    'UPSC prelims',
    'UPSC mains',
    'SSC preparation',
    'banking exam',
    'IAS preparation',
    'current affairs quiz',
    'GovPrep AI',
  ],
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://govprep.ai'),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'GovPrep AI',
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#FF9933" />
      </head>
      <body className="flex min-h-screen flex-col">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <NewsletterPopup />
        </ThemeProvider>
      </body>
    </html>
  );
}
