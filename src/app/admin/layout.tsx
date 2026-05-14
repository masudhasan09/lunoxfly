import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import AdminLayoutClient from './AdminLayoutClient';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);

  if (!session) redirect('/login');

  // Only ADMIN and EDITOR can access /admin (PRICING_MGR goes to /dashboard)
  const allowedRoles = ['ADMIN', 'EDITOR', 'PRICING_MGR'];
  if (!allowedRoles.includes(session.user.role)) redirect('/dashboard');

  return (
    <AdminLayoutClient user={session.user}>
      {children}
    </AdminLayoutClient>
  );
}
