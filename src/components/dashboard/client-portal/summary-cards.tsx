import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card"
import { Wallet, FileBarChart2, FileText, MessageSquareWarning } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';

export function SummaryCards() {
  const empresaId = getCurrentEmpresaId();
  const { CLIENTES, COTIZACIONES, REPORTES_TECNICOS, PQRS } = getCompanyData(empresaId);
  // En una app real, el ID del cliente vendría de la sesión de autenticación.
  const clientId = 'cliente-1';
  const cliente = CLIENTES.find(c => c.id === clientId);

  const pendingQuotes = COTIZACIONES.filter(q => q.clienteId === clientId && q.estado === 'pendiente').length;
  // Para la demo, contamos todos los reportes enviados como "nuevos". En una app real, esto usaría un flag "visto".
  const newReports = REPORTES_TECNICOS.filter(r => r.clienteId === clientId && r.enviadoAlCliente).length; 
  const openTickets = PQRS.filter(p => p.clienteId === clientId && (p.estado === 'abierto' || p.estado === 'en_progreso')).length;
  
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Estado de Cuenta
          </CardTitle>
          <Wallet className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className={`text-2xl font-bold ${cliente?.estadoCuenta && cliente.estadoCuenta < 0 ? 'text-destructive' : ''}`}>{formatCurrency(cliente?.estadoCuenta || 0)}</div>
          <p className="text-xs text-muted-foreground">
            Saldo pendiente de pago
          </p>
        </CardContent>
      </Card>
       <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Cotizaciones Pendientes
          </CardTitle>
          <FileBarChart2 className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{pendingQuotes}</div>
          <p className="text-xs text-muted-foreground">
            Esperando tu aprobación
          </p>
        </CardContent>
      </Card>
       <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Nuevos Reportes
          </CardTitle>
          <FileText className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{newReports}</div>
          <p className="text-xs text-muted-foreground">
            Disponibles para tu revisión
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Tickets Abiertos</CardTitle>
          <MessageSquareWarning className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{openTickets}</div>
          <p className="text-xs text-muted-foreground">
            En seguimiento por nuestro equipo
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
