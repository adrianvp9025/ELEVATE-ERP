import { InstallationForm } from '@/components/dashboard/installations/installation-form';

export default function NewInstallationOrderPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold tracking-tight mb-6">Crear Nueva Orden de Instalación</h1>
      <InstallationForm />
    </div>
  );
}
