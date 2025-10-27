import { LogisticsDashboard } from "@/components/dashboard/logistics/logistics-dashboard";

export default function LogisticsPage() {
  return (
    <div className="flex-1 space-y-4">
      <div className="space-y-1 mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Rutas y Movilidad Técnica</h1>
        <p className="text-muted-foreground">
          Planifica, visualiza y gestiona las rutas de los técnicos en campo.
        </p>
      </div>
      <LogisticsDashboard />
    </div>
  );
}
