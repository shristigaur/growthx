import Dashboard from '@/components/Dashboard';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export const metadata = {
  title: 'Dashboard',
};

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const session = cookieStore.get('growthx_session')?.value;
  const userCookie = cookieStore.get('growthx_user')?.value;

  if (!session) {
    redirect('/login');
  }

  let user = { name: 'GrowthX User', email: 'user@growthx.com' };

  if (userCookie) {
    try {
      const parsedUser = JSON.parse(userCookie) as { name?: string; email?: string };
      user = {
        name: parsedUser.name || user.name,
        email: parsedUser.email || user.email,
      };
    } catch {
      user = { name: 'GrowthX User', email: 'user@growthx.com' };
    }
  }

  return <Dashboard user={user} />;
}
