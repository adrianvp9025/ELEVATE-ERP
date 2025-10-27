
'use client';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Factory, Loader, CheckCircle, AlertTriangle } from 'lucide-react';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { formatCurrency } from '@/lib/utils';
import { startOfMonth, isWithinInterval, parseISO } from "date-fns";

export function ProductionSummaryCards() {
    const empresaId = getCurrentEmpresaId();
    const { ORDENES_PRODUCCION } = getCompanyData(empresaId);
    
    const activeOrders = ORDENES_PRODUCCION.filter(o => o.estado === 'en_produccion' || o.estado === 'control_calidad').length;
    const completedOrders = ORDENES_PRODUCCION.filter(o => o.estado === 'entregada').length;
    const delayedOrders = ORDENES_PRODUCCION.filter(o => o.estado === 'retrasada').length;

    const now = new Date();
    const monthStart = startOfMonth(now);
    const monthlyCosts = ORDENES_PRODUCCION
        .filter(o => isWithinInterval(parseISO(o.fechaInicioEstimada), {start: monthStart, end: now}))
        .reduce((acc, order) => acc + (order.costos.total || 0), 0);

    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Órdenes Activas</CardTitle>
                    <Loader className="h-4 w-4 text-muted-foreground animate-spin" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{activeOrders}</div>
                    <p className="text-xs text-muted-foreground">En producción o control de calidad.</p>
                </CardContent>
             </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Órdenes Completadas</CardTitle>
                    <CheckCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-green-600">{completedOrders}</div>
                    <p className="text-xs text-muted-foreground">Total de órdenes entregadas.</p>
                </CardContent>
             </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Órdenes Retrasadas</CardTitle>
                    <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-destructive">{delayedOrders}</div>
                    <p className="text-xs text-muted-foreground">Requieren atención inmediata.</p>
                </CardContent>
             </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Costo Mensual</CardTitle>
                    <Factory className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{formatCurrency(monthlyCosts)}</div>
                    <p className="text-xs text-muted-foreground">Costo total de producción este mes.</p>
                </CardContent>
             </Card>
        </div>
    )
}
