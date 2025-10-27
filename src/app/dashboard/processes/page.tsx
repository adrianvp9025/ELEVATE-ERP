import { ProcessesDashboard } from '@/components/dashboard/processes/process-template-list';

export default function ProcessesDashboardPage() {
  return (
    <div className="flex-1 space-y-6">
      <div className="space-y-1 mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Gestión de Procesos Dinámicos</h1>
        <p className="text-muted-foreground">
          Diseña, gestiona y supervisa los flujos de trabajo personalizados de tu empresa.
        </p>
      </div>
      <ProcessesDashboard />
    </div>
  );
}
