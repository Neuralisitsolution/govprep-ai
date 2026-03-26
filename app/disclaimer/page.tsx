import type { Metadata } from 'next';
import { generateMetadata as genMeta } from '@/lib/seo-helpers';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = genMeta({
  title: 'Disclaimer',
  description: 'Disclaimer for GovPrep AI - important information about our AI-generated content.',
  path: '/disclaimer',
});

export default function DisclaimerPage() {
  return (
    <div className="container-main py-8">
      <Breadcrumbs items={[{ name: 'Disclaimer' }]} />

      <article className="mx-auto max-w-3xl">
        <h1 className="font-heading text-3xl font-extrabold text-gray-900 dark:text-white">Disclaimer</h1>
        <p className="mt-2 text-sm text-gray-500">Last updated: {new Date().toLocaleDateString('en-IN', { month: 'long', day: 'numeric', year: 'numeric' })}</p>

        <div className="mt-8 space-y-6 text-gray-700 dark:text-gray-300">
          <div className="rounded-xl border border-saffron-200 bg-saffron-50 p-6 dark:border-saffron-800 dark:bg-saffron-900/20">
            <p className="font-medium text-gray-900 dark:text-white">
              GovPrep AI uses artificial intelligence to generate educational content. While we strive for accuracy, AI-generated content may contain errors or inaccuracies. Always verify important information from official sources.
            </p>
          </div>

          <section>
            <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">AI-Generated Content</h2>
            <p>The articles, quizzes, and study materials on this platform are generated using artificial intelligence (Google Gemini). While our AI is trained to produce accurate and exam-relevant content, it may occasionally contain inaccuracies, outdated information, or misinterpretations.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">Not Official Study Material</h2>
            <p>GovPrep AI is a supplementary resource and should not be treated as an official study material or a replacement for standard textbooks, coaching materials, or official government publications.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">News Sources</h2>
            <p>We aggregate news from publicly available RSS feeds of reputed publications. The original content belongs to respective publishers. Our AI provides analysis and exam-focused interpretation of these news items.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">No Guarantee of Results</h2>
            <p>Using GovPrep AI does not guarantee success in any examination. Exam success depends on multiple factors including consistent study, proper strategy, and official preparation resources.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">External Links</h2>
            <p>Our platform may contain links to external websites. We are not responsible for the content or privacy practices of these external sites.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">Advertisements</h2>
            <p>This platform displays advertisements through Google AdSense. We are not responsible for the content of third-party advertisements. Ad presence does not imply endorsement.</p>
          </section>
        </div>
      </article>
    </div>
  );
}
