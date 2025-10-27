'use client';

import { Pie, PieChart, Cell } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';
import { PQRS } from '@/lib/data';
import type { PqrsEstado } from '@/lib/types';

const statusTranslations: Record<PqrsEstado, string> = {
  abierto: 'Abiertos',
  en_progreso: 'En Progreso',
  resuelto: 'Resueltos',
  cerrado: 'Cerrados'
};

const chartConfig = {
  abierto: { label: 'Abiertos', color: 'hsl(var(--chart-5))' },
  en_progreso: { label: 'En Progreso', color: 'hsl(var(--chart-2))' },
  resuelto: { label: 'Resueltos', color: 'hsl(var(--chart-1))' },
  cerrado: { label: 'Cerrados', color: 'hsl(var(--chart-4))' },
} satisfies ChartConfig;


export function TicketsStatusChart() {
  const statusCounts = PQRS.reduce((acc, ticket) => {
    acc[ticket.estado] = (acc[ticket.estado] || 0) + 1;
    return acc;
  }, {} as Record<PqrsEstado, number>);

  const chartData = Object.entries(statusCounts).map(([status, count]) => ({
    name: statusTranslations[status as PqrsEstado],
    value: count,
    fill: `var(--color-${status})`
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Tickets por Estado</CardTitle>
        <CardDescription>Distribución de todos los tickets de soporte.</CardDescription>
      </CardHeader>
      <CardContent className="flex items-center justify-center">
        <ChartContainer config={chartConfig} className="mx-auto aspect-square h-[250px]">
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent nameKey="name" />} />
            <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100}>
               {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
