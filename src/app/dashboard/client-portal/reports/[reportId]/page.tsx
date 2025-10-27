import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { ReportDetailViewClient } from '@/components/dashboard/client-portal/report-detail-view-client';

export default function ClientReportDetailPage({ params }: { params: { reportId: string } }) {
  const empresaId = getCurrentEmpresaId();
  const { REPORTES_TECNICOS } = getCompanyData(empresaId);
  const report = REPORTES_TECNICOS.find(r => r.id === params.reportId);

  if (!report || !report.enviadoAlCliente) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h1 className="text-2xl font-bold">Reporte no encontrado</h1>
            <p className="text-muted-foreground">El reporte que buscas no existe o no está disponible.</p>
            <Button asChild className="mt-4">
                <Link href="/dashboard/client-portal/reports">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Volver a Reportes
                </Link>
            </Button>
        </div>
    )
  }

  return (
    <div className="space-y-6">
        <Button asChild variant="outline" size="sm">
            <Link href="/dashboard/client-portal/reports">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver a la lista
            </Link>
        </Button>
      <ReportDetailViewClient initialReport={report} />
    </div>
  );
}
