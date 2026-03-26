import Link from 'next/link';

interface BreadcrumbItem {
  name: string;
  href?: string;
}

export default function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav className="mb-4 text-sm" aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1" role="list">
        <li>
          <Link href="/" className="text-gray-500 hover:text-saffron-500 dark:text-gray-400">
            Home
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={index} className="flex items-center gap-1">
            <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            {item.href ? (
              <Link href={item.href} className="text-gray-500 hover:text-saffron-500 dark:text-gray-400">
                {item.name}
              </Link>
            ) : (
              <span className="text-gray-900 dark:text-white">{item.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
