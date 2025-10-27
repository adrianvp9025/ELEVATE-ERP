'use client';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card"
import { DollarSign, FileWarning, CheckCircle2 } from 'lucide-react'
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { formatCurrency } from '@/lib/utils'
import { Button } from "@/components/ui/button";

export function AccountStatus() {
  const empresaId = getCurrentEmpresaId();
  const { CLIENTES, PAGOS } = getCompanyData(empresaId);
  const clientId = 'cliente-1';
  const cliente = CLIENTES.find(c => c.id === clientId);
  const pendingPayments = PAGOS.filter(p => p.clienteId === clientId && p.estado === 'pendiente');
  const overduePayments = PAGOS.filter(p => p.clienteId === clientId && p.estado === 'vencido');
  const totalDebt = pendingPayments.reduce((acc, p) => acc + p.valor, 0) + overduePayments.reduce((acc, p) => acc + p.valor, 0);

  return (
    <Card>
        <CardHeader>
            <CardTitle>Estado de Cuenta</CardTitle>
            <CardDescription>Resumen de tu situación financiera actual con nosotros.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
             <div className="flex flex-col items-center justify-center p-6 bg-muted/50 rounded-lg">
                <DollarSign className="h-8 w-8 text-primary mb-2" />
                <p className="text-sm text-muted-foreground">Saldo Total Pendiente</p>
                <p className={`text-3xl font-bold ${totalDebt > 0 ? 'text-destructive' : 'text-primary'}`}>{formatCurrency(totalDebt)}</p>
            </div>
             <div className="flex flex-col items-center justify-center p-6 bg-muted/50 rounded-lg">
                <FileWarning className="h-8 w-8 text-amber-600 mb-2" />
                <p className="text-sm text-muted-foreground">Facturas Vencidas</p>
                <p className="text-3xl font-bold text-amber-600">{overduePayments.length}</p>
            </div>
             <div className="flex flex-col items-center justify-center p-6 bg-muted/50 rounded-lg">
                <CheckCircle2 className="h-8 w-8 text-green-600 mb-2" />
                <p className="text-sm text-muted-foreground">Facturas Pendientes</p>
                <p className="text-3xl font-bold text-green-600">{pendingPayments.length}</p>
            </div>
        </CardContent>
        <CardFooter>
            <Button disabled>Pagar Saldo Total (Próximamente)</Button>
        </CardFooter>
    </Card>
  )
}
