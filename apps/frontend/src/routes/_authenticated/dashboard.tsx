import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_authenticated/dashboard')({
  component: DashboardPage,
});

function DashboardPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-(--text-primary)">Inicio</h1>
      <p className="mt-2 text-sm text-(--text-secondary)">Dashboard en construcción.</p>
    </div>
  );
}
