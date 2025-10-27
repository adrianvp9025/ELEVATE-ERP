import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { PQRS } from '@/lib/data';
import { TicketDetailViewAdmin } from '@/components/dashboard/tickets/ticket-detail-view';

export default function AdminTicketDetailPage({ params }: { params: { ticketId: string } }) {
  const ticket = PQRS.find(q => q.id === params.ticketId);

  if (!ticket) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h1 className="text-2xl font-bold">Ticket no encontrado</h1>
            <p className="text-muted-foreground">El ticket que buscas no existe o ha sido eliminado.</p>
            <Button asChild className="mt-4">
                <Link href="/dashboard/tickets">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Volver a la Bandeja
                </Link>
            </Button>
        </div>
    )
  }

  return (
    <div className="space-y-6">
        <Button asChild variant="outline" size="sm">
            <Link href="/dashboard/tickets">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver a la lista
            </Link>
        </Button>
      <TicketDetailViewAdmin ticket={ticket} />
    </div>
  );
}
