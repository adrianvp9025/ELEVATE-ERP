import { QuoteForm } from '@/components/dashboard/quotes/quote-form';

export default function NewQuotePage() {
  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold tracking-tight mb-6">Crear Nueva Cotización</h1>
      <QuoteForm />
    </div>
  );
}
