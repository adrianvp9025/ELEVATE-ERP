import { MaintenanceAnalyticsDashboard } from "@/components/dashboard/analytics/maintenance-analytics";

export default function MaintenanceAnalyticsPage() {
  return (
    <div className="flex-1 space-y-4">
      <div className="space-y-1 mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Análisis de Mantenimiento</h1>
        <p className="text-muted-foreground">
          Métricas y KPIs sobre la operación de mantenimiento.
        </p>
      </div>
      <MaintenanceAnalyticsDashboard />
    </div>
  );
}
