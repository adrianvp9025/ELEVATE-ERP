import { DocumentDetailView } from '@/components/dashboard/documents/document-detail-view';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function DocumentDetailPage({ params }: { params: { documentId: string } }) {
  const empresaId = getCurrentEmpresaId();
  const { DOCUMENTOS } = getCompanyData(empresaId);
  const document = DOCUMENTOS.find(d => d.id === params.documentId);

  if (!document) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h1 className="text-2xl font-bold">Documento no encontrado</h1>
            <p className="text-muted-foreground">El documento que buscas no existe o ha sido eliminado.</p>
            <Button asChild className="mt-4">
                <Link href="/dashboard/documents">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Volver a Documentos
                </Link>
            </Button>
        </div>
    )
  }

  return (
    <div>
        <Button asChild variant="outline" size="sm" className="mb-4">
            <Link href="/dashboard/documents">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver a la lista
            </Link>
        </Button>
      <DocumentDetailView document={document} />
    </div>
  );
}
