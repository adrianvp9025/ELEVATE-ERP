import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { DB_DATA } from '@/lib/data';
import { InstallationDetailView } from '@/components/dashboard/installations/installation-detail-view';
import { getCurrentEmpresaId } from '@/lib/auth';

export default function InstallationOrderDetailPage({ params }: { params: { orderId: string } }) {
  const empresaId = getCurrentEmpresaId();
  const { ORDENES_INSTALACION = [] } = DB_DATA[empresaId] || {};
  const order = ORDENES_INSTALACION.find(p => p.id === params.orderId);

  if (!order) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h1 className="text-2xl font-bold">Orden de instalación no encontrada</h1>
            <p className="text-muted-foreground">La orden que buscas no existe o ha sido eliminada.</p>
            <Button asChild className="mt-4">
                <Link href="/dashboard/installations">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Volver a Instalaciones
                </Link>
            </Button>
        </div>
    )
  }

  return (
    <div className="space-y-6">
        <Button asChild variant="outline" size="sm">
            <Link href="/dashboard/installations">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver al listado
            </Link>
        </Button>
      <InstallationDetailView order={order} />
    </div>
  );
}
