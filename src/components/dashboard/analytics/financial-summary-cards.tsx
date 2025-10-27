'use client';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { DollarSign, TrendingUp, TrendingDown, GanttChartSquare } from 'lucide-react';
import { FINANCIAL_TRANSACTIONS, PROYECTOS } from '@/lib/data';
import { formatCurrency, cn } from '@/lib/utils';
import { startOfMonth, endOfMonth, isWithinInterval } from 'date-fns';
import { Skeleton } from '@/components/ui/skeleton';

export function FinancialSummaryCards() {
    const now = new Date();
    const monthStart = startOfMonth(now);
    const monthEnd = endOfMonth(now);

    const monthlyTransactions = FINANCIAL_TRANSACTIONS.filter(t => 
        isWithinInterval(new Date(t.date), { start: monthStart, end: monthEnd })
    );

    const monthlyIncome = monthlyTransactions
        .filter(t => t.type === 'ingreso')
        .reduce((acc, t) => acc + t.amount, 0);
    
    const monthlyCost = monthlyTransactions
        .filter(t => t.type === 'costo')
        .reduce((acc, t) => acc + t.amount, 0);

    const netMargin = monthlyIncome - monthlyCost;
    const activeProjects = PROYECTOS.filter(p => p.estado === 'en_progreso').length;

    const renderCardContent = (value: number, prefix = '', className = '') => {
        return <div className={cn("text-2xl font-bold", className)}>{prefix}{formatCurrency(value)}</div>;
    };

    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Ingresos (Este Mes)</CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    {renderCardContent(monthlyIncome)}
                    <p className="text-xs text-muted-foreground">Total facturado en el mes actual.</p>
                </CardContent>
             </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Costos (Este Mes)</CardTitle>
                    <TrendingDown className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    {renderCardContent(monthlyCost, '', 'text-destructive')}
                    <p className="text-xs text-muted-foreground">Total de gastos operativos del mes.</p>
                </CardContent>
             </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Margen Neto (Este Mes)</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className={`text-2xl font-bold ${netMargin >= 0 ? 'text-primary' : 'text-destructive'}`}>{formatCurrency(netMargin)}</div>
                    <p className="text-xs text-muted-foreground">Ingresos menos costos del mes.</p>
                </CardContent>
             </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Proyectos Activos</CardTitle>
                    <GanttChartSquare className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{activeProjects}</div>
                    <p className="text-xs text-muted-foreground">Proyectos actualmente en progreso.</p>
                </CardContent>
             </Card>
        </div>
    )
}
