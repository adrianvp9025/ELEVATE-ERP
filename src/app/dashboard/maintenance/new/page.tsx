import { MaintenanceForm } from '@/components/dashboard/maintenance/maintenance-form';

export default function NewMaintenanceOrderPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold tracking-tight mb-6">Crear Nueva Orden de Mantenimiento</h1>
      <MaintenanceForm />
    </div>
  );
}
