'use client';

import { useState } from 'react';
import Breadcrumbs from '@/components/Breadcrumbs';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('loading');
    // In production, this would POST to an API endpoint
    await new Promise((r) => setTimeout(r, 1000));
    setStatus('success');
    setForm({ name: '', email: '', subject: '', message: '' });
  }

  return (
    <div className="container-main py-8">
      <Breadcrumbs items={[{ name: 'Contact Us' }]} />

      <div className="mx-auto max-w-2xl">
        <h1 className="font-heading text-3xl font-extrabold text-gray-900 dark:text-white">Contact Us</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Have questions, suggestions, or feedback? We&apos;d love to hear from you.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {[
            { label: 'Email', value: 'support@govprep.ai', icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
            { label: 'Response Time', value: 'Within 24 hours', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
            { label: 'Follow Us', value: '@GovPrepAI', icon: 'M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z' },
          ].map((item) => (
            <div key={item.label} className="card text-center">
              <svg className="mx-auto h-6 w-6 text-saffron-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
              </svg>
              <h3 className="mt-2 text-sm font-semibold text-gray-900 dark:text-white">{item.label}</h3>
              <p className="mt-1 text-sm text-gray-500">{item.value}</p>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
              <input id="name" type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-saffron-500 focus:outline-none focus:ring-1 focus:ring-saffron-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
              <input id="email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-saffron-500 focus:outline-none focus:ring-1 focus:ring-saffron-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white" />
            </div>
          </div>
          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Subject</label>
            <input id="subject" type="text" required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-saffron-500 focus:outline-none focus:ring-1 focus:ring-saffron-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white" />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Message</label>
            <textarea id="message" rows={5} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-saffron-500 focus:outline-none focus:ring-1 focus:ring-saffron-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white" />
          </div>
          <button type="submit" disabled={status === 'loading'} className="btn-primary w-full">
            {status === 'loading' ? 'Sending...' : 'Send Message'}
          </button>
          {status === 'success' && <p className="text-center text-sm text-trigreen-500">Message sent successfully! We&apos;ll get back to you soon.</p>}
          {status === 'error' && <p className="text-center text-sm text-red-500">Something went wrong. Please try again.</p>}
        </form>
      </div>
    </div>
  );
}
