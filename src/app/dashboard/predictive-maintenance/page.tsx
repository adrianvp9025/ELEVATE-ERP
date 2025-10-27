import { PredictiveMaintenanceDashboard } from '@/components/dashboard/predictive-maintenance/predictive-maintenance-dashboard';

export default function PredictiveMaintenancePage() {
  return (
    <div className="flex-1 space-y-6">
      <div className="space-y-1 mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Mantenimiento Predictivo</h1>
        <p className="text-muted-foreground">
          Analiza datos, anticipa fallos y genera campañas de mantenimiento proactivas.
        </p>
      </div>
      <PredictiveMaintenanceDashboard />
    </div>
  );
}
