'use client';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { FINANCIAL_TRANSACTIONS } from '@/lib/data';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { formatCurrency } from '@/lib/utils';

export function IncomeExpenseChart() {
    const dataByMonth = FINANCIAL_TRANSACTIONS.reduce((acc, t) => {
        const month = format(parseISO(t.date), 'yyyy-MM');
        if (!acc[month]) {
            acc[month] = { month, ingresos: 0, costos: 0 };
        }
        if (t.type === 'ingreso') {
            acc[month].ingresos += t.amount;
        } else {
            acc[month].costos += t.amount;
        }
        return acc;
    }, {} as Record<string, { month: string, ingresos: number, costos: number }>);

    const chartData = Object.values(dataByMonth).sort((a,b) => a.month.localeCompare(b.month)).map(d => ({
        ...d,
        month: format(parseISO(d.month), "MMM yy", { locale: es })
    }));

    return (
        <Card>
            <CardHeader>
                <CardTitle>Evolución de Ingresos y Costos</CardTitle>
                <CardDescription>Comparativa mensual del flujo financiero.</CardDescription>
            </CardHeader>
            <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis tickFormatter={(value) => formatCurrency(value as number, 'COP').replace('$', '')} />
                        <Tooltip formatter={(value) => formatCurrency(value as number, 'COP')} />
                        <Legend />
                        <Line type="monotone" dataKey="ingresos" stroke="hsl(var(--primary))" name="Ingresos" />
                        <Line type="monotone" dataKey="costos" stroke="hsl(var(--destructive))" name="Costos" />
                    </LineChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    )
}
