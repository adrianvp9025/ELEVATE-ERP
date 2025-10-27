import { EquipmentDetailView } from '@/components/dashboard/equipment/equipment-detail-view';
import { EQUIPOS } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function EquipmentDetailPage({ params }: { params: { equipmentId: string } }) {
  const equipment = EQUIPOS.find(p => p.id === params.equipmentId);

  if (!equipment) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h1 className="text-2xl font-bold">Equipo no encontrado</h1>
            <p className="text-muted-foreground">El equipo que buscas no existe o ha sido eliminado.</p>
            <Button asChild className="mt-4">
                <Link href="/dashboard/equipment">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Volver a Equipos
                </Link>
            </Button>
        </div>
    )
  }

  return (
    <div>
        <Button asChild variant="outline" size="sm" className="mb-4">
            <Link href="/dashboard/equipment">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver a la lista
            </Link>
        </Button>
      <EquipmentDetailView equipment={equipment} />
    </div>
  );
}
