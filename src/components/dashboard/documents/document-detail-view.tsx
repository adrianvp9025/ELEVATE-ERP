'use client';
import { useState, useEffect } from 'react';
import type { Documento } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { Calendar, User, FileText, Folder } from 'lucide-react';
import { PdfViewer } from './pdf-viewer';
import { DocumentActions } from './document-actions';
import { DocumentHistoryTimeline } from './document-history-timeline';
import { Skeleton } from '@/components/ui/skeleton';

interface DocumentDetailViewProps {
  document: Documento;
}

export function DocumentDetailView({ document: initialDocument }: DocumentDetailViewProps) {
  const [document, setDocument] = useState<Documento>(initialDocument);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  
  const empresaId = getCurrentEmpresaId();
  const { CLIENTES, USUARIOS } = getCompanyData(empresaId);

  const cliente = CLIENTES.find(c => c.id === document.clienteId);
  const uploader = USUARIOS.find(u => u.id === document.subidoPorId);

  return (
    <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
           <PdfViewer documentUrl={document.url} />
           <Card>
                <CardHeader>
                    <CardTitle>Historial de Aprobación</CardTitle>
                </CardHeader>
                <CardContent>
                    <DocumentHistoryTimeline history={document.historialAprobacion} />
                </CardContent>
            </Card>
        </div>

        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-start gap-2">
                        <FileText className="h-6 w-6 mt-1 text-primary"/>
                        {document.nombre}
                    </CardTitle>
                    <CardDescription>ID: {document.id.toUpperCase()}</CardDescription>
                </CardHeader>
                <CardContent className="text-sm space-y-4">
                    <div className="flex items-start gap-3"><Folder className="h-5 w-5 mt-1 text-primary" /><div><strong>Tipo:</strong><p>{document.tipo}</p></div></div>
                    <div className="flex items-start gap-3"><User className="h-5 w-5 mt-1 text-primary" /><div><strong>Cliente:</strong><p>{cliente?.nombre}</p></div></div>
                    <div className="flex items-start gap-3"><User className="h-5 w-5 mt-1 text-primary" /><div><strong>Subido por:</strong><p>{uploader?.nombre}</p></div></div>
                    <div className="flex items-start gap-3"><Calendar className="h-5 w-5 mt-1 text-primary" /><div><strong>Fecha:</strong><p>{isClient ? format(parseISO(document.fechaSubida), "PPP", { locale: es }) : <Skeleton className="h-4 w-24" />}</p></div></div>
                </CardContent>
            </Card>

            <DocumentActions document={document} setDocument={setDocument} />
        </div>
    </div>
  );
}
