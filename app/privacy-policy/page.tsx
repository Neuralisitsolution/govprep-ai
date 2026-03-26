import type { Metadata } from 'next';
import { generateMetadata as genMeta } from '@/lib/seo-helpers';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = genMeta({
  title: 'Privacy Policy',
  description: 'Privacy Policy of GovPrep AI - how we collect, use, and protect your information.',
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <div className="container-main py-8">
      <Breadcrumbs items={[{ name: 'Privacy Policy' }]} />

      <article className="mx-auto max-w-3xl">
        <h1 className="font-heading text-3xl font-extrabold text-gray-900 dark:text-white">Privacy Policy</h1>
        <p className="mt-2 text-sm text-gray-500">Last updated: {new Date().toLocaleDateString('en-IN', { month: 'long', day: 'numeric', year: 'numeric' })}</p>

        <div className="mt-8 space-y-6 text-gray-700 dark:text-gray-300">
          <section>
            <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">Information We Collect</h2>
            <p>We may collect the following information:</p>
            <ul className="mt-2 list-inside list-disc space-y-1">
              <li>Email address (when you subscribe to our newsletter)</li>
              <li>Usage data (pages visited, time spent, quiz scores)</li>
              <li>Device information (browser type, operating system)</li>
              <li>Chat messages sent to our AI assistant</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">How We Use Your Information</h2>
            <ul className="mt-2 list-inside list-disc space-y-1">
              <li>To send daily newsletter and current affairs updates</li>
              <li>To improve our content and platform experience</li>
              <li>To provide personalized content recommendations</li>
              <li>To analyze platform usage and performance</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">Cookies</h2>
            <p>We use cookies and similar tracking technologies to track activity on our platform. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">Third-Party Services</h2>
            <p>We use the following third-party services:</p>
            <ul className="mt-2 list-inside list-disc space-y-1">
              <li>Google Analytics for website analytics</li>
              <li>Google AdSense for displaying advertisements</li>
              <li>Google Gemini API for AI-powered content generation</li>
              <li>MongoDB Atlas for data storage</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">Data Security</h2>
            <p>We implement appropriate security measures to protect your personal information. However, no method of transmission over the Internet is 100% secure.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">Your Rights</h2>
            <p>You have the right to access, update, or delete your personal information. To exercise these rights, please contact us at support@govprep.ai.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">Contact</h2>
            <p>For any questions about this Privacy Policy, contact us at support@govprep.ai.</p>
          </section>
        </div>
      </article>
    </div>
  );
}
