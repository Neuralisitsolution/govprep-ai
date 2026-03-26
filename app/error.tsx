'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="container-main flex min-h-[60vh] items-center justify-center py-16">
      <div className="text-center">
        <h1 className="font-heading text-4xl font-extrabold text-red-500">Oops!</h1>
        <h2 className="mt-4 font-heading text-xl font-bold text-gray-900 dark:text-white">Something went wrong</h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          {error.message || 'An unexpected error occurred. Please try again.'}
        </p>
        <button onClick={reset} className="btn-primary mt-8">
          Try Again
        </button>
      </div>
    </div>
  );
}
