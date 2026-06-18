import type { Client } from '@/types/clients.ts';
import { z } from 'zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { type ClientPayload, clientsApi } from '@/features/clients/clients.api.ts';
import { Label } from '@/components/ui/Label.tsx';
import { Input } from '@/components/ui/Input.tsx';
import { Button } from '@/components/ui/Button.tsx';

const schema = z.object({
  name: z.string().min(2, 'Mínimo 2 caracteres').max(120),
  email: z.string().email('Email inválido').or(z.literal('')).optional(),
  phone: z.string().max(50).optional(),
  notes: z.string().max(2000).optional(),
});

type FormValues = z.infer<typeof schema>;

interface Props {
  onSuccess: (client: Client) => void;
  onCancel: () => void;
}

export function ClientForm({ onSuccess, onCancel }: Props) {
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    setError(null);
    try {
      const payload: ClientPayload = {
        name: values.name,
        email: values.email || undefined,
        phone: values.phone || undefined,
        notes: values.notes || undefined,
      };
      const client = await clientsApi.create(payload);
      onSuccess(client);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al crear cliente');
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="name">Nombre</Label>
        <Input
          id="name"
          placeholder="Ej: Estudio López"
          error={errors.name?.message}
          {...register('name')}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="contacto@ejemplo.com"
          error={errors.email?.message}
          {...register('email')}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="phone">Teléfono</Label>
        <Input
          id="phone"
          placeholder="+54 11 1234-5678"
          error={errors.phone?.message}
          {...register('phone')}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="notes">Notas</Label>
        <textarea
          id="notes"
          rows={3}
          placeholder="Detalles adicionales..."
          className="rounded-md border border-(--border) bg-(--surface-raised) px-3 py-2 text-sm text-(--text-primary) placeholder:text-(--text-muted) focus:outline-none focus:ring-2 focus:ring-(--accent-ring) focus:border-(--accent) hover:border-(--border-strong) transition-colors resize-none"
          {...register('notes')}
        />
      </div>

      {error && (
        <p className="rounded-md bg-negative-bg px-3 py-2 text-sm text-negative-fg">{error}</p>
      )}

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" loading={isSubmitting}>
          Crear cliente
        </Button>
      </div>
    </form>
  );
}
