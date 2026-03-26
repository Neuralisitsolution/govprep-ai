import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container-main flex min-h-[60vh] items-center justify-center py-16">
      <div className="text-center">
        <h1 className="font-heading text-6xl font-extrabold text-saffron-500">404</h1>
        <h2 className="mt-4 font-heading text-2xl font-bold text-gray-900 dark:text-white">Page Not Found</h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link href="/" className="btn-primary">Go Home</Link>
          <Link href="/quiz" className="btn-secondary">Take Quiz</Link>
        </div>
      </div>
    </div>
  );
}
