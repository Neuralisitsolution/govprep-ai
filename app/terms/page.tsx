import type { Metadata } from 'next';
import { generateMetadata as genMeta } from '@/lib/seo-helpers';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = genMeta({
  title: 'Terms of Service',
  description: 'Terms of Service for GovPrep AI platform.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <div className="container-main py-8">
      <Breadcrumbs items={[{ name: 'Terms of Service' }]} />

      <article className="mx-auto max-w-3xl">
        <h1 className="font-heading text-3xl font-extrabold text-gray-900 dark:text-white">Terms of Service</h1>
        <p className="mt-2 text-sm text-gray-500">Last updated: {new Date().toLocaleDateString('en-IN', { month: 'long', day: 'numeric', year: 'numeric' })}</p>

        <div className="mt-8 space-y-6 text-gray-700 dark:text-gray-300">
          <section>
            <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">Acceptance of Terms</h2>
            <p>By accessing and using GovPrep AI, you accept and agree to be bound by these Terms of Service. If you do not agree, please do not use our platform.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">Use of Service</h2>
            <p>GovPrep AI provides AI-generated current affairs content for educational purposes. You agree to use the platform only for lawful purposes related to exam preparation and learning.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">Content</h2>
            <ul className="mt-2 list-inside list-disc space-y-1">
              <li>All content is AI-generated and curated for educational purposes</li>
              <li>Content should be used as supplementary study material, not as a sole source</li>
              <li>We recommend verifying critical information from official government sources</li>
              <li>Content may not be reproduced, distributed, or used commercially without permission</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">Intellectual Property</h2>
            <p>All content, design, and technology on GovPrep AI are protected by intellectual property laws. News articles are sourced from public RSS feeds and analyzed through our AI engine.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">Limitation of Liability</h2>
            <p>GovPrep AI is provided &ldquo;as is&rdquo; without warranties of any kind. We are not liable for any damages arising from the use of our platform or reliance on our content.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">Modifications</h2>
            <p>We reserve the right to modify these terms at any time. Continued use of the platform after changes constitutes acceptance of the new terms.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">Contact</h2>
            <p>For questions about these Terms, contact us at support@govprep.ai.</p>
          </section>
        </div>
      </article>
    </div>
  );
}
