import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { z } from 'zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { register as registerUser } from '@/features/auth/auth.store.ts';
import { Card } from '@/components/ui/Card.tsx';
import { Label } from '@/components/ui/Label.tsx';
import { Input } from '@/components/ui/Input.tsx';
import { Button } from '@/components/ui/Button.tsx';

export const Route = createFileRoute('/register')({
  component: RegisterPage,
});

const schema = z.object({
  firstName: z.string().min(2, 'Mínimo 2 caracteres'),
  lastName: z.string().min(2, 'Mínimo 2 caracteres'),
  email: z.email('Email inválido'),
  password: z.string().min(8, 'Mínimo 8 caracteres'),
  taxRegime: z.enum(['monotributo', 'responsable_inscripto']),
});

type FormValues = z.infer<typeof schema>;

function RegisterPage() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { taxRegime: 'monotributo' },
  });

  async function onSubmit(values: FormValues) {
    setServerError(null);
    try {
      await registerUser(values);
      await navigate({ to: '/dashboard' });
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Error al registrarse');
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-(--surface) px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="inline-flex size-14 items-center justify-center rounded-2xl bg-(--accent) mb-4">
            <span className="text-2xl font-extrabold text-white">C</span>
          </div>
          <h1 className="text-2xl font-bold text-(--text-primary)">Creá tu cuenta</h1>
          <p className="mt-1 text-sm text-(--text-secondary)">Gratis, sin tarjeta de crédito</p>
        </div>

        <Card className="p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="firstName">Nombre</Label>
                <Input
                  id="firstName"
                  placeholder="Juan"
                  autoComplete="given-name"
                  error={errors.firstName?.message}
                  {...register('firstName')}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="lastName">Apellido</Label>
                <Input
                  id="lastName"
                  placeholder="Pérez"
                  autoComplete="family-name"
                  error={errors.lastName?.message}
                  {...register('lastName')}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="vos@ejemplo.com"
                autoComplete="email"
                error={errors.email?.message}
                {...register('email')}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="password">Contraseña</Label>
              <Input
                id="password"
                type="password"
                placeholder="Mínimo 8 caracteres"
                autoComplete="new-password"
                error={errors.password?.message}
                {...register('password')}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="taxRegime">Régimen fiscal</Label>
              <select
                id="taxRegime"
                className="h-10 w-full rounded-md border border-(--border) bg-(--surface-raised) px-3 text-sm text-(--text-primary) focus:outline-none focus:ring-2 focus:ring-(--accent-ring) focus:border-(--accent) hover:border-(--border-strong) transition-colors"
                {...register('taxRegime')}
              >
                <option value="monotributo">Monotributo</option>
                <option value="responsable_inscripto">Responsable Inscripto</option>
              </select>
              {errors.taxRegime ? (
                <span className="text-xs text-negative">{errors.taxRegime.message}</span>
              ) : null}
            </div>

            {serverError ? (
              <p className="rounded-md bg-negative-bg px-3 py-2 text-sm text-negative-fg">
                {serverError}
              </p>
            ) : null}

            <Button type="submit" size="lg" loading={isSubmitting} className="mt-1 w-full">
              Crear cuenta
            </Button>
          </form>
        </Card>

        <p className="mt-6 text-center text-sm text-(--text-secondary)">
          ¿Ya tenés cuenta?{' '}
          <Link to="/login" className="font-semibold text-(--accent) hover:underline">
            Iniciá sesión
          </Link>
        </p>
      </div>
    </div>
  );
}
