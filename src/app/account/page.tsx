import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import AccountDashboard from '@/components/account/AccountDashboard';

export const metadata: Metadata = {
  title: 'My account',
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://preconstructionmiami.net/account' },
};

export default function AccountPage() {
  return (
    <div className="g page p25 pt-14 min-[1140px]:pt-[70px]">
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="crumb"><Link href="/">Home</Link> / Account</nav>
        <Suspense fallback={<p>Loading your account…</p>}>
          <AccountDashboard />
        </Suspense>
      </div>
    </div>
  );
}
