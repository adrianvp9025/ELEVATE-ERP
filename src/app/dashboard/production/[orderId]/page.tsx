import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { DB_DATA } from '@/lib/data';
import { ProductionOrderDetailView } from '@/components/dashboard/production/production-order-detail-view';
import { getCurrentEmpresaId } from '@/lib/auth';

export default function ProductionOrderDetailPage({ params }: { params: { orderId: string } }) {
  const empresaId = getCurrentEmpresaId();
  const { ORDENES_PRODUCCION } = DB_DATA[empresaId];
  const order = ORDENES_PRODUCCION.find(p => p.id === params.orderId);

  if (!order) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h1 className="text-2xl font-bold">Orden de producción no encontrada</h1>
            <p className="text-muted-foreground">La orden que buscas no existe o ha sido eliminada.</p>
            <Button asChild className="mt-4">
                <Link href="/dashboard/production">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Volver a Producción
                </Link>
            </Button>
        </div>
    )
  }

  return (
    <div className="space-y-6">
        <Button asChild variant="outline" size="sm">
            <Link href="/dashboard/production">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver al listado
            </Link>
        </Button>
      <ProductionOrderDetailView order={order} />
    </div>
  );
}
