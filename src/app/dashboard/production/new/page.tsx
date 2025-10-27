import { ProductionOrderForm } from '@/components/dashboard/production/production-order-form';

export default function NewProductionOrderPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold tracking-tight mb-6">Crear Nueva Orden de Producción</h1>
      <ProductionOrderForm />
    </div>
  );
}
