import { Calculator, Home, List, LogOut, User, Users } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link, useRouterState } from '@tanstack/react-router';
import { logout } from '@/features/auth/auth.store.ts';
import { cn } from '@/lib/utils.ts';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Inicio', icon: Home },
  { to: '/calculator', label: 'Calcular', icon: Calculator },
  { to: '/clients', label: 'Clientes', icon: Users },
  { to: '/movements', label: 'Movimientos', icon: List },
  { to: '/profile', label: 'Perfil', icon: User },
];

export function AppLayout({ children }: { children: ReactNode }) {
  const { location } = useRouterState();

  function handleLogout() {
    logout();
    window.location.href = '/login';
  }

  return (
    <div className="flex min-h-screen bg-(--surface)">
      {/* Sidebar */}
      <aside className="flex w-60 shrink-0 flex-col border-r border-(--border) bg-(--surface-raised) px-4 py-6">
        {/* Logo */}
        <div className="mb-8 flex items-center gap-3 px-2">
          <div className="flex size-10 items-center justify-center rounded-xl bg-(--accent)">
            <span className="text-lg font-extrabold text-white">C</span>
          </div>
          <div>
            <p className="text-sm font-bold text-(--text-primary)">CuentaClara</p>
            <p className="text-xs text-(--text-muted)">Plan Calma</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex flex-1 flex-col gap-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
            const active = location.pathname.startsWith(to);
            return (
              <Link
                key={to}
                to={to}
                className={cn(
                  'flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors',
                  active
                    ? 'bg-(--accent-subtle) text-(--accent)'
                    : 'text-(--text-secondary) hover:bg-(--surface-hover) hover:text-(--text-primary)',
                )}
              >
                <Icon className="size-4 shrink-0" />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-(--text-muted) hover:bg-(--surface-hover) hover:text-negative transition-colors"
        >
          <LogOut className="size-4 shrink-0" />
          Cerrar sesión
        </button>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-y-auto px-8 py-8">{children}</main>
    </div>
  );
}
