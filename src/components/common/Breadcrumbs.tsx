'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface Breadcrumb {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items?: Breadcrumb[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  const pathname = usePathname();

  const breadcrumbs: Breadcrumb[] =
    items && items.length > 0
      ? items
      : (() => {
        const paths = pathname.split('/').filter((path) => path);

        const crumbs = paths.map((path, index) => {
          // ✅ Decode %20 into spaces
          const decodedPath = decodeURIComponent(path);

          const label = decodedPath
            .split('-')
            .map(
              (word) =>
                word.charAt(0).toUpperCase() + word.slice(1)
            )
            .join(' ');

          let href = '/' + paths.slice(0, index + 1).join('/');

          // ✅ Override Products breadcrumb
          if (label.toLowerCase() === 'products' || label.toLowerCase() === 'leafletinfo') {
            return { label }; // non-clickable
          }
          return { label, href };
        });

        return [{ label: 'Home', href: '/' }, ...crumbs];
      })();

  return (
    <nav className="flex flex-wrap items-center gap-1 text-[12px] font-light italic">
      {breadcrumbs.map((breadcrumb, index) => (
        <span key={index} className="flex items-center">
          {breadcrumb.href && index !== breadcrumbs.length - 1 ? (
            <Link href={breadcrumb.href} className="underline">
              {breadcrumb.label}
            </Link>
          ) : (
            <span>{breadcrumb.label}</span>
          )}

          {index < breadcrumbs.length - 1 && (
            <span className="mx-1">&gt;</span>
          )}
        </span>
      ))}
    </nav>
  );
}
