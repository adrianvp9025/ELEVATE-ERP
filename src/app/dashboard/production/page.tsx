import { ProductionDashboard } from '@/components/dashboard/production/production-dashboard';

export default function ProductionPage() {
  return (
    <div className="flex-1 space-y-6">
      <div className="space-y-1 mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Producción y Fabricación</h1>
        <p className="text-muted-foreground">
          Gestiona las órdenes de producción, controla los costos y supervisa el avance.
        </p>
      </div>
      <ProductionDashboard />
    </div>
  );
}
