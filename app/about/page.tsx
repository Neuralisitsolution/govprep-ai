import type { Metadata } from 'next';
import { generateMetadata as genMeta } from '@/lib/seo-helpers';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = genMeta({
  title: 'About Us',
  description: 'Learn about GovPrep AI - India\'s AI-powered current affairs platform for government exam preparation.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <div className="container-main py-8">
      <Breadcrumbs items={[{ name: 'About Us' }]} />

      <article className="mx-auto max-w-3xl">
        <h1 className="font-heading text-3xl font-extrabold text-gray-900 dark:text-white">About GovPrep AI</h1>

        <div className="mt-8 space-y-6 text-gray-700 dark:text-gray-300">
          <p className="text-lg">
            GovPrep AI is India&apos;s first AI-powered current affairs platform designed specifically for government exam aspirants. We leverage cutting-edge artificial intelligence to curate, analyze, and present daily news in an exam-focused format.
          </p>

          <h2 className="font-heading text-2xl font-bold text-gray-900 dark:text-white">Our Mission</h2>
          <p>
            To democratize quality current affairs preparation by making AI-powered, exam-focused content accessible to every government exam aspirant across India, regardless of their location or financial background.
          </p>

          <h2 className="font-heading text-2xl font-bold text-gray-900 dark:text-white">What We Offer</h2>
          <ul className="list-inside list-disc space-y-2">
            <li>AI-curated daily current affairs with UPSC exam perspective</li>
            <li>Three daily editions — Morning (6 AM), Afternoon (12 PM), Evening (6 PM)</li>
            <li>GS Paper-wise tagging for every article</li>
            <li>Prelims and Mains relevance analysis</li>
            <li>Probable exam questions with detailed explanations</li>
            <li>Previous Year Question connections</li>
            <li>Daily 10-question MCQ quiz</li>
            <li>AI-powered doubt solving chatbot</li>
            <li>Monthly PDF magazine compilations</li>
          </ul>

          <h2 className="font-heading text-2xl font-bold text-gray-900 dark:text-white">How It Works</h2>
          <p>
            Our platform fetches news from trusted sources like The Hindu, Indian Express, PIB, and DD News. Our AI engine then analyzes each article through the lens of government examinations, generating comprehensive study material with exam-specific insights, probable questions, and connections to previous year papers.
          </p>

          <h2 className="font-heading text-2xl font-bold text-gray-900 dark:text-white">Quality Assurance</h2>
          <p>
            Every article goes through a quality scoring system. Only content that scores above 70 out of 100 on our quality parameters — including content depth, exam relevance, proper GS tagging, and question quality — gets published on the platform.
          </p>

          <h2 className="font-heading text-2xl font-bold text-gray-900 dark:text-white">Our Sources</h2>
          <p>
            We aggregate news from India&apos;s most trusted publications including The Hindu, Indian Express, Press Information Bureau (PIB), DD News, and Down To Earth for comprehensive coverage across all subjects.
          </p>
        </div>
      </article>
    </div>
  );
}
