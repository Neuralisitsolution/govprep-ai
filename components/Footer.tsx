import Link from 'next/link';
import NewsletterSignup from './NewsletterSignup';

const categories = [
  { name: 'Polity', href: '/category/polity' },
  { name: 'Economy', href: '/category/economy' },
  { name: 'Environment', href: '/category/environment' },
  { name: 'Science & Tech', href: '/category/science' },
  { name: 'International', href: '/category/international' },
  { name: 'Defence', href: '/category/defence' },
  { name: 'Art & Culture', href: '/category/art-culture' },
];

const exams = [
  { name: 'UPSC CSE', href: '/exam/upsc' },
  { name: 'SSC CGL', href: '/exam/ssc' },
  { name: 'Banking (IBPS/SBI)', href: '/exam/banking' },
  { name: 'Railway (RRB)', href: '/exam/railway' },
];

const links = [
  { name: 'About Us', href: '/about' },
  { name: 'Contact', href: '/contact' },
  { name: 'Privacy Policy', href: '/privacy-policy' },
  { name: 'Terms of Service', href: '/terms' },
  { name: 'Disclaimer', href: '/disclaimer' },
];

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-950" role="contentinfo">
      <div className="container-main py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2" aria-label="GovPrep AI Home">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-saffron-500 to-trigreen-500">
                <span className="text-lg font-bold text-white">G</span>
              </div>
              <div>
                <span className="font-heading text-xl font-bold text-gray-900 dark:text-white">GovPrep</span>
                <span className="ml-1 font-heading text-xl font-bold text-saffron-500">AI</span>
              </div>
            </Link>
            <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
              India&apos;s #1 AI-powered current affairs platform for government exam aspirants.
              Daily curated content for UPSC, SSC, Banking &amp; Railway exams.
            </p>
            <div className="mt-4">
              <NewsletterSignup compact />
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-gray-900 dark:text-white">
              Categories
            </h3>
            <ul className="mt-4 space-y-2" role="list">
              {categories.map((cat) => (
                <li key={cat.href}>
                  <Link href={cat.href} className="text-sm text-gray-600 hover:text-saffron-500 dark:text-gray-400 dark:hover:text-saffron-400">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Exams */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-gray-900 dark:text-white">
              Exam Prep
            </h3>
            <ul className="mt-4 space-y-2" role="list">
              {exams.map((exam) => (
                <li key={exam.href}>
                  <Link href={exam.href} className="text-sm text-gray-600 hover:text-saffron-500 dark:text-gray-400 dark:hover:text-saffron-400">
                    {exam.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/quiz" className="text-sm text-gray-600 hover:text-saffron-500 dark:text-gray-400 dark:hover:text-saffron-400">
                  Daily Quiz
                </Link>
              </li>
              <li>
                <Link href="/resources" className="text-sm text-gray-600 hover:text-saffron-500 dark:text-gray-400 dark:hover:text-saffron-400">
                  Resources &amp; PDFs
                </Link>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-gray-900 dark:text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2" role="list">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-600 hover:text-saffron-500 dark:text-gray-400 dark:hover:text-saffron-400">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 border-t border-gray-200 pt-8 dark:border-gray-800">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              &copy; {new Date().getFullYear()} GovPrep AI. All rights reserved.
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500">
              Content is AI-generated and curated for educational purposes. Always verify from official sources.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
