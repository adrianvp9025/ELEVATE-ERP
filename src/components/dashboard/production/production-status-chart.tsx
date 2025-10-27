'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import type { EstadoProduccion } from '@/lib/types';

const statusTranslations: Record<EstadoProduccion, string> = {
  planificada: 'Planificadas',
  en_produccion: 'En Producción',
  control_calidad: 'En Calidad',
  lista_para_entrega: 'Listas',
  entregada: 'Entregadas',
  retrasada: 'Retrasadas',
  cancelada: 'Canceladas'
};

const chartConfig = {
  count: {
    label: 'Órdenes',
    color: 'hsl(var(--chart-1))',
  },
} satisfies ChartConfig;

export function ProductionStatusChart() {
  const empresaId = getCurrentEmpresaId();
  const { ORDENES_PRODUCCION } = getCompanyData(empresaId);

  const statusCounts = ORDENES_PRODUCCION.reduce((acc, order) => {
    const statusKey = order.estado;
    acc[statusKey] = (acc[statusKey] || 0) + 1;
    return acc;
  }, {} as Record<EstadoProduccion, number>);

  const chartData = Object.entries(statusCounts).map(([status, count]) => ({
    status: statusTranslations[status as EstadoProduccion] || status,
    count: count,
  }));

  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle>Estado de las Órdenes de Producción</CardTitle>
        <CardDescription>Resumen de todas las órdenes por su estado actual.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="status"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 10)}
            />
            <YAxis />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="count" fill="var(--color-count)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
