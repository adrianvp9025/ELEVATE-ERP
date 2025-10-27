import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { MaintenanceDetailView } from '@/components/dashboard/maintenance/maintenance-detail-view';

export default function MaintenanceOrderDetailPage({ params }: { params: { orderId: string } }) {
  const empresaId = getCurrentEmpresaId();
  const { ORDENES_MANTENIMIENTO } = getCompanyData(empresaId);
  const order = ORDENES_MANTENIMIENTO.find(o => o.id === params.orderId);

  if (!order) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h1 className="text-2xl font-bold">Orden de mantenimiento no encontrada</h1>
            <p className="text-muted-foreground">La orden que buscas no existe o ha sido eliminada.</p>
            <Button asChild className="mt-4">
                <Link href="/dashboard/maintenance">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Volver al listado
                </Link>
            </Button>
        </div>
    )
  }

  return (
    <div className="space-y-6">
        <Button asChild variant="outline" size="sm">
            <Link href="/dashboard/maintenance">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver al listado
            </Link>
        </Button>
      <MaintenanceDetailView order={order} />
    </div>
  );
}
