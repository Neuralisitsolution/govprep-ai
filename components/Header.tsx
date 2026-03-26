'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import SearchBar from './SearchBar';

const categories = [
  { name: 'Polity', href: '/category/polity' },
  { name: 'Economy', href: '/category/economy' },
  { name: 'Environment', href: '/category/environment' },
  { name: 'Science', href: '/category/science' },
  { name: 'International', href: '/category/international' },
  { name: 'Defence', href: '/category/defence' },
  { name: 'Art & Culture', href: '/category/art-culture' },
];

const exams = [
  { name: 'UPSC', href: '/exam/upsc' },
  { name: 'SSC', href: '/exam/ssc' },
  { name: 'Banking', href: '/exam/banking' },
  { name: 'Railway', href: '/exam/railway' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  return (
    <header className="gradient-border-top sticky top-0 z-50 bg-white shadow-sm dark:bg-gray-950" role="banner">
      {/* Top bar */}
      <div className="bg-navy-500 px-4 py-1 text-center text-xs text-white dark:bg-gray-900">
        <span>AI-Powered Current Affairs for Government Exam Aspirants</span>
      </div>

      <div className="container-main">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2" aria-label="GovPrep AI Home">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-saffron-500 to-trigreen-500">
              <span className="text-lg font-bold text-white">G</span>
            </div>
            <div>
              <span className="font-heading text-xl font-bold text-gray-900 dark:text-white">GovPrep</span>
              <span className="ml-1 font-heading text-xl font-bold text-saffron-500">AI</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            <Link href="/" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800">
              Home
            </Link>

            {/* Categories dropdown */}
            <div className="group relative">
              <button className="rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800" aria-haspopup="true">
                Categories
                <svg className="ml-1 inline h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="invisible absolute left-0 top-full z-50 w-48 rounded-lg border border-gray-200 bg-white py-2 shadow-lg group-hover:visible dark:border-gray-700 dark:bg-gray-900" role="menu">
                {categories.map((cat) => (
                  <Link key={cat.href} href={cat.href} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800" role="menuitem">
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Exams dropdown */}
            <div className="group relative">
              <button className="rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800" aria-haspopup="true">
                Exams
                <svg className="ml-1 inline h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="invisible absolute left-0 top-full z-50 w-48 rounded-lg border border-gray-200 bg-white py-2 shadow-lg group-hover:visible dark:border-gray-700 dark:bg-gray-900" role="menu">
                {exams.map((exam) => (
                  <Link key={exam.href} href={exam.href} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800" role="menuitem">
                    {exam.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link href="/quiz" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800">
              Daily Quiz
            </Link>
            <Link href="/resources" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800">
              Resources
            </Link>
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
              aria-label="Toggle search"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
              aria-label="Toggle theme"
            >
              <svg className="h-5 w-5 dark:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
              <svg className="hidden h-5 w-5 dark:block" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden dark:text-gray-400 dark:hover:bg-gray-800"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Search bar */}
      {searchOpen && (
        <div className="border-t border-gray-200 bg-white px-4 py-3 dark:border-gray-800 dark:bg-gray-950">
          <div className="container-main">
            <SearchBar onClose={() => setSearchOpen(false)} />
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <nav className="border-t border-gray-200 bg-white lg:hidden dark:border-gray-800 dark:bg-gray-950" aria-label="Mobile navigation">
          <div className="space-y-1 px-4 py-3">
            <Link href="/" className="block rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800" onClick={() => setMobileMenuOpen(false)}>
              Home
            </Link>

            <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-gray-500">Categories</div>
            {categories.map((cat) => (
              <Link key={cat.href} href={cat.href} className="block rounded-lg px-6 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800" onClick={() => setMobileMenuOpen(false)}>
                {cat.name}
              </Link>
            ))}

            <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-gray-500">Exams</div>
            {exams.map((exam) => (
              <Link key={exam.href} href={exam.href} className="block rounded-lg px-6 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800" onClick={() => setMobileMenuOpen(false)}>
                {exam.name}
              </Link>
            ))}

            <Link href="/quiz" className="block rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800" onClick={() => setMobileMenuOpen(false)}>
              Daily Quiz
            </Link>
            <Link href="/resources" className="block rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800" onClick={() => setMobileMenuOpen(false)}>
              Resources
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
