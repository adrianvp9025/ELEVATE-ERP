import { ReportDetailView } from '@/components/dashboard/reports/report-detail-view';
import { REPORTES_TECNICOS } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function ReportDetailPage({ params }: { params: { reportId: string } }) {
  const report = REPORTES_TECNICOS.find(r => r.id === params.reportId);

  if (!report) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h1 className="text-2xl font-bold">Reporte no encontrado</h1>
            <p className="text-muted-foreground">El reporte que buscas no existe o ha sido eliminado.</p>
            <Button asChild className="mt-4">
                <Link href="/dashboard/reports">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Volver a Reportes
                </Link>
            </Button>
        </div>
    )
  }

  return (
    <div>
        <Button asChild variant="outline" size="sm" className="mb-4">
            <Link href="/dashboard/reports">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver a la lista
            </Link>
        </Button>
      <ReportDetailView report={report} />
    </div>
  );
}
