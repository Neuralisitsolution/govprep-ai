'use client';

import { useState, useEffect } from 'react';

export default function NewsletterPopup() {
  const [show, setShow] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const dismissed = localStorage.getItem('newsletter_popup_dismissed');
    const subscribed = localStorage.getItem('newsletter_subscribed');
    if (dismissed || subscribed) return;

    const timer = setTimeout(() => setShow(true), 30000);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setShow(false);
    localStorage.setItem('newsletter_popup_dismissed', Date.now().toString());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name }),
      });

      if (res.ok) {
        setStatus('success');
        setMessage('Welcome aboard! Check your email for a welcome message.');
        localStorage.setItem('newsletter_subscribed', 'true');
        setTimeout(() => setShow(false), 3000);
      } else {
        const data = await res.json();
        setStatus('error');
        setMessage(data.error || 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setMessage('Network error. Please try again.');
    }
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-gray-900">
        <button
          onClick={handleClose}
          className="absolute right-3 top-3 rounded-full p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300"
          aria-label="Close"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="mb-5 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#FF9933] to-[#138808]">
            <svg className="h-7 w-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
            Never Miss Today&apos;s Current Affairs!
          </h3>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Get daily UPSC-focused current affairs delivered to your inbox every morning at 7 AM.
          </p>
        </div>

        {status === 'success' ? (
          <div className="rounded-lg bg-green-50 p-4 text-center text-sm font-medium text-[#138808] dark:bg-green-900/20 dark:text-green-400">
            {message}
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="space-y-3">
              <div>
                <label htmlFor="popup-name" className="mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400">
                  Name (optional)
                </label>
                <input
                  id="popup-name"
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-11 w-full rounded-lg border border-[#E2E8F0] px-4 text-sm text-gray-900 placeholder-gray-400 focus:border-[#FF9933] focus:outline-none focus:ring-1 focus:ring-[#FF9933] dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500"
                />
              </div>
              <div>
                <label htmlFor="popup-email" className="mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400">
                  Email address
                </label>
                <input
                  id="popup-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-11 w-full rounded-lg border border-[#E2E8F0] px-4 text-sm text-gray-900 placeholder-gray-400 focus:border-[#FF9933] focus:outline-none focus:ring-1 focus:ring-[#FF9933] dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500"
                />
              </div>
            </div>
            {status === 'error' && (
              <p className="mt-2 text-xs font-medium text-[#EF4444]">{message}</p>
            )}
            <button
              type="submit"
              disabled={status === 'loading'}
              className="mt-4 h-11 w-full rounded-lg bg-[#FF9933] text-sm font-bold text-white transition-colors hover:bg-[#E88A2D] disabled:opacity-50"
            >
              {status === 'loading' ? 'Subscribing...' : 'Subscribe - It\'s Free!'}
            </button>
            <p className="mt-3 text-center text-xs text-gray-500">
              No spam. Unsubscribe anytime.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
