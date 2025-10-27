import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { WarrantyDetailView } from '@/components/dashboard/warranties/warranty-detail-view';

export default function WarrantyDetailPage({ params }: { params: { warrantyId: string } }) {
  const empresaId = getCurrentEmpresaId();
  const { GARANTIAS } = getCompanyData(empresaId);
  const warranty = GARANTIAS.find(g => g.id === params.warrantyId);

  if (!warranty) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h1 className="text-2xl font-bold">Garantía no encontrada</h1>
            <p className="text-muted-foreground">La garantía que buscas no existe o ha sido eliminada.</p>
            <Button asChild className="mt-4">
                <Link href="/dashboard/warranties">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Volver a Garantías
                </Link>
            </Button>
        </div>
    )
  }

  return (
    <div className="space-y-6">
        <Button asChild variant="outline" size="sm">
            <Link href="/dashboard/warranties">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver a la lista
            </Link>
        </Button>
      <WarrantyDetailView warranty={warranty} />
    </div>
  );
}
