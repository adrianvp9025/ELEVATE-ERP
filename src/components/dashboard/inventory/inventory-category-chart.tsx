'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import type { InventarioCategoria } from '@/lib/types';

const categoryTranslations: Record<InventarioCategoria, string> = {
  repuesto: 'Repuestos',
  herramienta: 'Herramientas',
  consumible: 'Consumibles',
};

const chartConfig = {
  count: {
    label: 'Items',
    color: 'hsl(var(--chart-2))',
  },
} satisfies ChartConfig;

export function InventoryCategoryChart() {
    const empresaId = getCurrentEmpresaId();
    const { INVENTARIO } = getCompanyData(empresaId);

    const categoryCounts = INVENTARIO.reduce((acc, item) => {
        acc[item.categoria] = (acc[item.categoria] || 0) + 1;
        return acc;
    }, {} as Record<InventarioCategoria, number>);

    const chartData = Object.entries(categoryCounts).map(([category, count]) => ({
        category: categoryTranslations[category as InventarioCategoria],
        count,
    }));
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Items de Inventario por Categoría</CardTitle>
        <CardDescription>Cantidad de tipos de ítems por categoría.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
          <BarChart accessibilityLayer data={chartData} layout="vertical">
            <CartesianGrid horizontal={false} />
            <YAxis
              dataKey="category"
              type="category"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              width={80}
            />
            <XAxis type="number" hide />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <Bar dataKey="count" fill="var(--color-count)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
