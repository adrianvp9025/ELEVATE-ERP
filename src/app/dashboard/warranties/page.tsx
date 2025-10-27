import { WarrantyDashboard } from '@/components/dashboard/warranties/warranty-dashboard';

export default function WarrantiesPage() {
  return (
    <div className="flex-1 space-y-6">
      <div className="space-y-1 mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Gestión de Garantías</h1>
        <p className="text-muted-foreground">
          Supervisa, gestiona y haz seguimiento a todas las garantías de equipos y servicios.
        </p>
      </div>
      <WarrantyDashboard />
    </div>
  );
}
