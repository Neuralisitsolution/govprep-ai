import type { Metadata } from 'next';
import { generateMetadata as genMeta } from '@/lib/seo-helpers';
import Breadcrumbs from '@/components/Breadcrumbs';
import AdBanner from '@/components/AdBanner';
import NewsletterSignup from '@/components/NewsletterSignup';

export const metadata: Metadata = genMeta({
  title: 'Resources & Monthly PDF Magazine',
  description: 'Download monthly current affairs PDF magazines, study materials, and preparation resources for UPSC and government exams.',
  path: '/resources',
});

const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export default function ResourcesPage() {
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  return (
    <div className="container-main py-8">
      <Breadcrumbs items={[{ name: 'Resources' }]} />

      <header className="mb-8">
        <h1 className="font-heading text-3xl font-extrabold text-gray-900 dark:text-white">Resources & Monthly Magazine</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Download monthly current affairs compilations, study guides, and exam-specific preparation resources.
        </p>
      </header>

      {/* Monthly Magazine */}
      <section className="mb-12" aria-label="Monthly PDF Magazine">
        <h2 className="mb-6 font-heading text-2xl font-bold text-gray-900 dark:text-white">Monthly PDF Magazine</h2>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {months.slice(0, currentMonth + 1).reverse().map((month, index) => {
            const year = currentYear;
            const isLatest = index === 0;
            return (
              <div key={month} className={`card ${isLatest ? 'border-saffron-300 ring-2 ring-saffron-500/20' : ''}`}>
                {isLatest && <span className="badge-saffron mb-2">Latest</span>}
                <h3 className="font-heading text-lg font-semibold text-gray-900 dark:text-white">
                  {month} {year}
                </h3>
                <p className="mt-1 text-sm text-gray-500">Monthly Current Affairs Compilation</p>
                <div className="mt-4 flex gap-2">
                  <button className="btn-primary flex-1 text-xs" aria-label={`Download ${month} ${year} PDF`}>
                    Download PDF
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <AdBanner className="mb-12" slot="resources-mid" format="horizontal" />

      {/* Study Resources */}
      <section className="mb-12" aria-label="Study Resources">
        <h2 className="mb-6 font-heading text-2xl font-bold text-gray-900 dark:text-white">Study Resources</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            { title: 'UPSC Prelims Quick Revision', description: 'Key facts and figures from current affairs for quick revision before Prelims.', badge: 'UPSC' },
            { title: 'Economy Budget Summary', description: 'Complete Union Budget analysis with exam-relevant points and expected questions.', badge: 'Economy' },
            { title: 'International Relations Digest', description: 'Monthly compilation of India\'s foreign relations, treaties, and diplomatic developments.', badge: 'IR' },
            { title: 'Environment & Ecology Notes', description: 'Comprehensive notes on environmental issues, policies, and conservation efforts.', badge: 'Environment' },
            { title: 'Government Schemes Compendium', description: 'Complete list of government schemes with objectives, features, and current status.', badge: 'Schemes' },
            { title: 'Science & Technology Updates', description: 'Latest developments in space, defense technology, biotechnology, and digital India.', badge: 'S&T' },
          ].map((resource) => (
            <div key={resource.title} className="card">
              <span className="badge-green">{resource.badge}</span>
              <h3 className="mt-3 font-heading font-semibold text-gray-900 dark:text-white">{resource.title}</h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{resource.description}</p>
              <button className="mt-4 text-sm font-medium text-saffron-500 hover:underline">Coming Soon</button>
            </div>
          ))}
        </div>
      </section>

      <NewsletterSignup />
    </div>
  );
}
