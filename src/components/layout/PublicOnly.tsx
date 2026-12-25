'use client';

import { usePathname } from 'next/navigation';

/** Public site chrome (menu, footer, chat) is hidden inside the admin area and on the map other sites embed. */
export default function PublicOnly({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin') || pathname?.startsWith('/embed/')) return null;
  return <>{children}</>;
}
