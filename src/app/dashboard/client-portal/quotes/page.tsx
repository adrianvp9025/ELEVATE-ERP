import { QuoteListClient } from '@/components/dashboard/client-portal/quote-list-client';

export default function ClientQuotesPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Cotizaciones</h1>
                <p className="text-muted-foreground">Revisa, aprueba o rechaza las cotizaciones enviadas por nuestro equipo de ventas.</p>
            </div>
            <QuoteListClient />
        </div>
    );
}
