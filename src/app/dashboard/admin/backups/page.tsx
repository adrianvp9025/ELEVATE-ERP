import { BackupDashboard } from '@/components/dashboard/admin/backup-dashboard';

export default function BackupsPage() {
  return (
    <div className="flex-1 space-y-6">
      <div className="space-y-1 mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Copias de Seguridad y Restauración</h1>
        <p className="text-muted-foreground">
          Gestiona, programa y restaura las copias de seguridad de los datos de tus clientes.
        </p>
      </div>
      <BackupDashboard />
    </div>
  );
}
