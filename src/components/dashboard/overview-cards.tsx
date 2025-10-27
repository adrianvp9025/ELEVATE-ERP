import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Wrench, Users, FileCheck, AlertTriangle } from 'lucide-react'
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';

export function OverviewCards() {
  const empresaId = getCurrentEmpresaId();
  const { EQUIPOS, CLIENTES, REPORTES_TECNICOS, PQRS } = getCompanyData(empresaId);

  const activeEquipments = EQUIPOS.filter(e => e.estado === 'instalado' || e.estado === 'en_mantenimiento').length;
  const totalClients = CLIENTES.length;
  const pendingApprovals = REPORTES_TECNICOS.filter(r => r.estado === 'en_revision').length;
  const openTickets = PQRS.filter(p => p.estado === 'abierto' || p.estado === 'en_progreso').length;
  
  return (
    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Equipos Activos
          </CardTitle>
          <Wrench className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{activeEquipments}</div>
          <p className="text-xs text-muted-foreground">
            Total de equipos operativos
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Clientes
          </CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalClients}</div>
          <p className="text-xs text-muted-foreground">
            Total de clientes registrados
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Aprobaciones Pendientes</CardTitle>
          <FileCheck className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-amber-600">{pendingApprovals}</div>
          <p className="text-xs text-muted-foreground">
            Reportes en revisión
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">PQRS Abiertos</CardTitle>
          <AlertTriangle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-destructive">{openTickets}</div>
          <p className="text-xs text-muted-foreground">
            Tickets esperando respuesta
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
