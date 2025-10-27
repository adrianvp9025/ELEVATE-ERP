import { InstallationList } from '@/components/dashboard/installations/installation-list';

export default function InstallationsPage() {
  return (
    <div className="flex-1 space-y-6">
      <div className="space-y-1 mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Gestión de Instalaciones</h1>
        <p className="text-muted-foreground">
          Coordina, ejecuta y audita todas las órdenes de instalación de equipos.
        </p>
      </div>
      <InstallationList />
    </div>
  );
}
