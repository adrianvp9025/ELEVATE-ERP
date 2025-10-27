import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { INVENTARIO } from '@/lib/data';
import { InventoryDetailView } from '@/components/dashboard/inventory/inventory-detail-view';

export default function InventoryItemDetailPage({ params }: { params: { itemId: string } }) {
  const item = INVENTARIO.find(i => i.id === params.itemId);

  if (!item) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h1 className="text-2xl font-bold">Ítem no encontrado</h1>
            <p className="text-muted-foreground">El ítem del inventario que buscas no existe.</p>
            <Button asChild className="mt-4">
                <Link href="/dashboard/inventory">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Volver al Inventario
                </Link>
            </Button>
        </div>
    )
  }

  return (
    <div className="space-y-6">
        <Button asChild variant="outline" size="sm">
            <Link href="/dashboard/inventory">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver a la lista
            </Link>
        </Button>
      <InventoryDetailView item={item} />
    </div>
  );
}
