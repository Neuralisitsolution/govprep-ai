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
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email"
          required
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-saffron-500 focus:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-white"
          aria-label="Email for newsletter"
        />
        <button type="submit" disabled={status === 'loading'} className="shrink-0 rounded-lg bg-saffron-500 px-3 py-2 text-sm font-medium text-white hover:bg-saffron-600 disabled:opacity-50">
          {status === 'loading' ? '...' : 'Join'}
        </button>
      </form>
    );
  }

  return (
    <section className="rounded-xl bg-gradient-to-r from-saffron-500 to-trigreen-500 p-8 text-white" aria-label="Newsletter signup">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-heading text-2xl font-bold">Stay Ahead in Your Preparation</h2>
        <p className="mt-2 text-white/90">
          Get daily current affairs digest, quiz links, and exam updates delivered to your inbox at 6 AM.
        </p>
        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            required
            className="rounded-lg border-2 border-white/30 bg-white/20 px-4 py-3 text-white placeholder-white/70 backdrop-blur-sm focus:border-white focus:outline-none sm:w-80"
            aria-label="Email for newsletter"
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="rounded-lg bg-white px-6 py-3 font-semibold text-saffron-600 transition hover:bg-gray-100 disabled:opacity-50"
          >
            {status === 'loading' ? 'Subscribing...' : 'Subscribe Free'}
          </button>
        </form>
        {status !== 'idle' && (
          <p className={`mt-3 text-sm ${status === 'success' ? 'text-white' : 'text-red-200'}`}>
            {message}
          </p>
        )}
      </div>
    </section>
  );
}
