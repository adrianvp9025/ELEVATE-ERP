import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { EquipmentDetailViewClient } from '@/components/dashboard/client-portal/equipment-detail-view-client';

export default function ClientEquipmentDetailPage({ params }: { params: { equipmentId: string } }) {
  const empresaId = getCurrentEmpresaId();
  const { EQUIPOS } = getCompanyData(empresaId);
  const equipment = EQUIPOS.find(p => p.id === params.equipmentId);

  if (!equipment) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h1 className="text-2xl font-bold">Equipo no encontrado</h1>
            <p className="text-muted-foreground">El equipo que buscas no existe o ha sido eliminado.</p>
            <Button asChild className="mt-4">
                <Link href="/dashboard/client-portal/equipment">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Volver a Mis Equipos
                </Link>
            </Button>
        </div>
    )
  }

  return (
    <div className="space-y-6">
        <Button asChild variant="outline" size="sm">
            <Link href="/dashboard/client-portal/equipment">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver a la lista
            </Link>
        </Button>
      <EquipmentDetailViewClient equipment={equipment} />
    </div>
  );
}
