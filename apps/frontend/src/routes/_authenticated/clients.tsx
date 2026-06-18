import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import type { Client } from '@/types/clients.ts';
import { clientsApi } from '@/features/clients/clients.api.ts';
import { Button } from '@/components/ui/Button.tsx';
import { Mail, Phone, Plus } from 'lucide-react';
import { Card } from '@/components/ui/Card.tsx';
import { Modal } from '@/components/ui/Modal';
import { ClientForm } from '@/features/clients/components/ClientForm.tsx';

export const Route = createFileRoute('/_authenticated/clients')({
  component: ClientsPage,
});

function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    clientsApi
      .list()
      .then(setClients)
      .finally(() => setLoading(false));
  }, []);

  function handleCreated(client: Client) {
    setClients((prev) => [client, ...prev]);
    setModalOpen(false);
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-sm text-(--text-secondary)">Gestión</p>
          <h1 className="text-3xl font-extrabold text-(--text-primary)">Clientes</h1>
        </div>
        <Button onClick={() => setModalOpen(true)}>
          <Plus className="size-4" /> Nuevo cliente
        </Button>
      </div>

      {loading ? (
        <p className="text-sm text-(--text-muted)">Cargando...</p>
      ) : clients.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-sm text-(--text-secondary)">Todavía no tenés clientes cargados.</p>
          <button
            onClick={() => setModalOpen(true)}
            className="mt-2 text-sm font-semibold text-(--accent) hover:underline"
          >
            Crear el primero
          </button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {clients.map((client) => (
            <Card key={client.id} className="p-4">
              <p className="font-semibold text-(--text-primary)">{client.name}</p>
              <div className="mt-2 flex flex-col gap-1 text-xs text-(--text-secondary)">
                {client.email && (
                  <span className="flex items-center gap-1.5">
                    <Mail className="size-3" />
                    {client.email}
                  </span>
                )}
                {client.phone && (
                  <span className="flex items-center gap-1.5">
                    <Phone className="size-3" />
                    {client.phone}
                  </span>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Nuevo cliente">
        <ClientForm onSuccess={handleCreated} onCancel={() => setModalOpen(false)} />
      </Modal>
    </div>
  );
}
