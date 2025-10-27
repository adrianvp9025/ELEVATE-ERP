'use client';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { FINANCIAL_TRANSACTIONS } from '@/lib/data';
import type { FinancialCategory } from '@/lib/types';

const COLORS = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))', 'hsl(var(--chart-5))'];

const categoryTranslations: Record<FinancialCategory, string> = {
    materiales: 'Materiales',
    mano_de_obra: 'Mano de Obra',
    transporte: 'Transporte',
    viaticos: 'Viáticos',
    facturacion_proyecto: 'Fact. Proyecto',
    facturacion_servicio: 'Fact. Servicio',
    otros: 'Otros',
};

export function CostByCategoryChart() {
    const costData = FINANCIAL_TRANSACTIONS.filter(t => t.type === 'costo').reduce((acc, t) => {
        const categoryName = categoryTranslations[t.category] || 'Otros';
        if (!acc[categoryName]) {
            acc[categoryName] = 0;
        }
        acc[categoryName] += t.amount;
        return acc;
    }, {} as Record<string, number>);

    const chartData = Object.entries(costData).map(([name, value]) => ({ name, value }));

    return (
        <Card>
            <CardHeader>
                <CardTitle>Distribución de Costos</CardTitle>
                <CardDescription>Costos operativos por categoría.</CardDescription>
            </CardHeader>
            <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                        <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} labelLine={false} label={({ percent }) => `${(percent * 100).toFixed(0)}%`}>
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}
