'use client';

import { useState } from 'react';

interface NewsletterSignupProps {
  compact?: boolean;
}

export default function NewsletterSignup({ compact = false }: NewsletterSignupProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus('loading');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        setStatus('success');
        setMessage('Thank you! You\'re now subscribed.');
        setEmail('');
      } else {
        const data = await res.json();
        setStatus('error');
        setMessage(data.error || 'Something went wrong.');
      }
    } catch {
      setStatus('error');
      setMessage('Network error. Please try again.');
    }
  }

  if (compact) {
    return (
      <div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email"
            required
            className="h-10 w-full rounded-lg border border-[#E2E8F0] bg-white px-4 text-sm text-gray-900 placeholder-gray-400 focus:border-[#FF9933] focus:outline-none focus:ring-1 focus:ring-[#FF9933] dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500"
            aria-label="Email for newsletter"
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="h-10 shrink-0 rounded-lg bg-[#FF9933] px-5 text-sm font-bold text-white transition-colors hover:bg-[#E88A2D] disabled:opacity-50"
          >
            {status === 'loading' ? '...' : 'Join'}
          </button>
        </form>
        {status === 'success' && (
          <p className="mt-2 text-xs font-medium text-[#138808]">{message}</p>
        )}
        {status === 'error' && (
          <p className="mt-2 text-xs font-medium text-[#EF4444]">{message}</p>
        )}
      </div>
    );
  }

  return (
    <section className="rounded-xl bg-gradient-to-r from-saffron-500 to-trigreen-500 p-8 text-white" aria-label="Newsletter signup">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-heading text-2xl font-bold">Stay Ahead in Your Preparation</h2>
        <p className="mt-2 text-white/90">
          Get daily current affairs digest, quiz links, and exam updates delivered to your inbox at 7 AM.
        </p>
        <form onSubmit={handleSubmit} className="mt-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="h-12 w-full rounded-lg border-2 border-white/30 bg-white/20 px-4 text-white placeholder-white/70 backdrop-blur-sm focus:border-white focus:outline-none sm:w-80"
              aria-label="Email for newsletter"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="h-12 shrink-0 rounded-lg bg-white px-6 font-bold text-saffron-600 transition hover:bg-gray-100 disabled:opacity-50"
            >
              {status === 'loading' ? 'Subscribing...' : 'Subscribe Free'}
            </button>
          </div>
        </form>
        {status === 'success' && (
          <p className="mt-3 text-sm font-medium text-white">{message}</p>
        )}
        {status === 'error' && (
          <p className="mt-3 text-sm font-medium text-red-200">{message}</p>
        )}
      </div>
    </section>
  );
}
