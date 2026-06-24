export const dynamic = 'force-dynamic';
import Navbar from '@/components/organisms/Navbar';
import Footer from '@/components/organisms/Footer';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
