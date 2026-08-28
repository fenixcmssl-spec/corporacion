import Sidebar from './components/Sidebar';
import { getDictionary } from '../../lib/i18n';
import { cookies } from 'next/headers';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const locale = cookieStore.get('NEXT_LOCALE')?.value || 'es';
  const dict = await getDictionary(locale);

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar dict={dict.sidebar} currentLocale={locale} />
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
