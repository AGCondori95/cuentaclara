import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';
import { AppLayout } from '@/layouts/AppLayout.tsx';

export const Route = createFileRoute('/_authenticated')({
  beforeLoad: () => {
    const token = localStorage.getItem('cc_token');
    if (!token) throw redirect({ to: '/login' });
  },
  component: () => (
    <AppLayout>
      <Outlet />
    </AppLayout>
  ),
});
