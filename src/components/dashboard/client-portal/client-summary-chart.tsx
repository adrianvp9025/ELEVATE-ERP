'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Cell } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import type { TaskStatus } from '@/lib/types';

const statusTranslations: Record<TaskStatus, string> = {
  pendiente: 'Pendientes',
  en_curso: 'En Curso',
  finalizada: 'Finalizadas'
};

const chartConfig = {
  count: {
    label: 'Tareas',
  },
  pendiente: { color: 'hsl(var(--chart-3))' },
  en_curso: { color: 'hsl(var(--chart-2))' },
  finalizada: { color: 'hsl(var(--chart-1))' },
} satisfies ChartConfig;

export function ClientSummaryChart() {
  const empresaId = getCurrentEmpresaId();
  const { TAREAS_TECNICAS } = getCompanyData(empresaId);
  const clientId = 'cliente-1';
  const clientTasks = TAREAS_TECNICAS.filter(t => t.clienteId === clientId);

  const taskStatusCounts = clientTasks.reduce((acc, task) => {
    acc[task.status] = (acc[task.status] || 0) + 1;
    return acc;
  }, {} as Record<TaskStatus, number>);

  const chartData = Object.entries(taskStatusCounts).map(([status, count]) => ({
    status: statusTranslations[status as TaskStatus] || status,
    count: count,
    fill: `var(--color-${status})`
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Resumen de Tareas Técnicas</CardTitle>
        <CardDescription>Estado de todas las tareas asociadas a tus equipos.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
          <BarChart accessibilityLayer data={chartData} layout="vertical">
            <CartesianGrid horizontal={false} />
            <YAxis
              dataKey="status"
              type="category"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
             <XAxis dataKey="count" type="number" hide />
            <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
            <Bar dataKey="count" radius={5}>
                {chartData.map((entry) => (
                    <Cell key={entry.status} fill={entry.fill} />
                ))}
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
