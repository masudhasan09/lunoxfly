export const dynamic = 'force-dynamic';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import AdminLayoutClient from './AdminLayoutClient';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);

  if (!session) redirect('/login');

  // PRICING_MGR has a dedicated /pricing-manager portal, not the admin panel
  const allowedRoles = ['ADMIN', 'EDITOR'];
  if (!allowedRoles.includes(session.user.role)) {
    if (session.user.role === 'PRICING_MGR') redirect('/pricing-manager');
    else redirect('/dashboard');
  }

  return (
    <AdminLayoutClient user={session.user}>
      {children}
    </AdminLayoutClient>
  );
}
