import { ReportListClient } from '@/components/dashboard/client-portal/report-list-client';

export default function ClientReportsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Reportes Técnicos</h1>
                <p className="text-muted-foreground">Accede a los reportes de mantenimiento y servicio de tus equipos.</p>
            </div>
            <ReportListClient />
        </div>
    );
}
