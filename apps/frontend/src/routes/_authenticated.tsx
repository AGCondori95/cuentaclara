import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/_authenticated')({
  beforeLoad: () => {
    const token = localStorage.getItem('cc_token');
    if (!token) {
      throw redirect({ to: '/login' });
    }
  },
  component: () => <Outlet />,
});
