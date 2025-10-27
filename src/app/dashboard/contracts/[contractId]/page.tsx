import { ContractDetailView } from '@/components/dashboard/contracts/contract-detail-view';
import { CONTRATOS } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function ContractDetailPage({ params }: { params: { contractId: string } }) {
  const contract = CONTRATOS.find(c => c.id === params.contractId);

  if (!contract) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h1 className="text-2xl font-bold">Contrato no encontrado</h1>
            <p className="text-muted-foreground">El contrato que buscas no existe o ha sido eliminado.</p>
            <Button asChild className="mt-4">
                <Link href="/dashboard/contracts">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Volver a Contratos
                </Link>
            </Button>
        </div>
    )
  }

  return (
    <div>
        <Button asChild variant="outline" size="sm" className="mb-4">
            <Link href="/dashboard/contracts">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver a la lista
            </Link>
        </Button>
      <ContractDetailView contract={contract} />
    </div>
  );
}
