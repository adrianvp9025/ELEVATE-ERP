'use client';

import { SummaryCards } from '@/components/dashboard/client-portal/summary-cards';
import { RecentActivityClient } from '@/components/dashboard/client-portal/recent-activity-client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { TicketList } from '@/components/dashboard/client-portal/ticket-list';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { ClientSummaryChart } from '@/components/dashboard/client-portal/client-summary-chart';

export default function ClientPortalDashboardPage() {
  const empresaId = getCurrentEmpresaId();
  const { CLIENTES } = getCompanyData(empresaId);
  const cliente = CLIENTES.find(c => c.id === 'cliente-1');

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
        Bienvenido al Portal, {cliente?.nombre}
      </h1>
      <SummaryCards />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 grid auto-rows-max gap-6">
          <RecentActivityClient />
          <ClientSummaryChart />
        </div>
        <div className="lg:col-span-1">
           <Card>
            <CardHeader>
              <CardTitle>Tickets (PQRS) Abiertos</CardTitle>
              <CardDescription>Resumen de tus solicitudes activas.</CardDescription>
            </CardHeader>
            <CardContent>
                <TicketList limit={3} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
