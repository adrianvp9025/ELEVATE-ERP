'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { FINANCIAL_TRANSACTIONS, PROYECTOS } from '@/lib/data';
import { formatCurrency } from '@/lib/utils';

export function ProfitabilityByProjectChart() {
    const projectFinancials = PROYECTOS.map(proj => {
        const projectTransactions = FINANCIAL_TRANSACTIONS.filter(t => t.relatedProjectId === proj.id);
        const ingresos = projectTransactions.filter(t => t.type === 'ingreso').reduce((acc, t) => acc + t.amount, 0);
        const costos = projectTransactions.filter(t => t.type === 'costo').reduce((acc, t) => acc + t.amount, 0);
        return {
            name: proj.nombre.substring(0, 20) + (proj.nombre.length > 20 ? '...' : ''),
            ingresos,
            costos,
            margen: ingresos - costos,
        };
    });

    return (
        <Card>
            <CardHeader>
                <CardTitle>Rentabilidad por Proyecto</CardTitle>
                <CardDescription>Análisis de ingresos, costos y margen por cada proyecto.</CardDescription>
            </CardHeader>
            <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                    <BarChart data={projectFinancials} layout="vertical" barSize={20}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" tickFormatter={(value) => formatCurrency(value as number).replace('$', '')} />
                        <YAxis type="category" dataKey="name" width={150} interval={0} />
                        <Tooltip formatter={(value) => formatCurrency(value as number)} />
                        <Legend />
                        <Bar dataKey="ingresos" fill="hsl(var(--chart-2))" name="Ingresos" />
                        <Bar dataKey="costos" fill="hsl(var(--chart-5))" name="Costos" />
                        <Bar dataKey="margen" fill="hsl(var(--primary))" name="Margen" />
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    )
}
