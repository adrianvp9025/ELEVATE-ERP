import { QuoteDetailView } from '@/components/dashboard/quotes/quote-detail-view';
import { COTIZACIONES } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function QuoteDetailPage({ params }: { params: { quoteId: string } }) {
  const quote = COTIZACIONES.find(q => q.id === params.quoteId);

  if (!quote) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h1 className="text-2xl font-bold">Cotización no encontrada</h1>
            <p className="text-muted-foreground">La cotización que buscas no existe o ha sido eliminada.</p>
            <Button asChild className="mt-4">
                <Link href="/dashboard/quotes">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Volver a Cotizaciones
                </Link>
            </Button>
        </div>
    )
  }

  return (
    <div>
        <Button asChild variant="outline" size="sm" className="mb-4">
            <Link href="/dashboard/quotes">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver a la lista
            </Link>
        </Button>
      <QuoteDetailView quote={quote} />
    </div>
  );
}
