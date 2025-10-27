import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { TicketDetailViewClient } from '@/components/dashboard/client-portal/ticket-detail-view';

export default function ClientTicketDetailPage({ params }: { params: { ticketId: string } }) {
  const empresaId = getCurrentEmpresaId();
  const { PQRS } = getCompanyData(empresaId);
  const ticket = PQRS.find(q => q.id === params.ticketId);

  if (!ticket) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h1 className="text-2xl font-bold">Ticket no encontrado</h1>
            <p className="text-muted-foreground">El ticket que buscas no existe o ha sido eliminado.</p>
            <Button asChild className="mt-4">
                <Link href="/dashboard/client-portal/tickets">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Volver a Mis Tickets
                </Link>
            </Button>
        </div>
    )
  }

  return (
    <div className="space-y-6">
        <Button asChild variant="outline" size="sm">
            <Link href="/dashboard/client-portal/tickets">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver a la lista
            </Link>
        </Button>
      <TicketDetailViewClient ticket={ticket} />
    </div>
  );
}
