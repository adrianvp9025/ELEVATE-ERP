import { MaintenanceList } from "@/components/dashboard/maintenance/maintenance-list";

export default function MaintenancePage() {
  return (
    <div className="flex-1 space-y-6">
      <div className="space-y-1 mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Gestión de Mantenimiento</h1>
        <p className="text-muted-foreground">
          Crea, asigna y supervisa todas las órdenes de mantenimiento preventivo y correctivo.
        </p>
      </div>
      <MaintenanceList />
    </div>
  );
}
