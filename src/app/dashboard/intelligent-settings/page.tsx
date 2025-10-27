import { IntelligentModeDashboard } from '@/components/dashboard/intelligent-settings/intelligent-mode-dashboard';

export default function IntelligentSettingsPage() {
  return (
    <div className="flex-1 space-y-6">
      <div className="space-y-1 mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Configuración Inteligente</h1>
        <p className="text-muted-foreground">
          Define el nivel de asistencia de la IA para cada módulo del ERP.
        </p>
      </div>
      <IntelligentModeDashboard />
    </div>
  );
}
