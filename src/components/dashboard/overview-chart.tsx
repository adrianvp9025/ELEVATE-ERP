'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import type { ProyectoEstado } from '@/lib/types';

const statusTranslations: Record<ProyectoEstado, string> = {
  planificacion: 'Planificación',
  en_progreso: 'En Progreso',
  finalizado: 'Finalizado',
  cancelado: 'Cancelado',
  pendiente: 'Pendiente'
};

const chartConfig = {
  count: {
    label: 'Proyectos',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

export function OverviewChart() {
  const empresaId = getCurrentEmpresaId();
  const { PROYECTOS } = getCompanyData(empresaId);

  const projectStatusCounts = PROYECTOS.reduce((acc, project) => {
    acc[project.estado] = (acc[project.estado] || 0) + 1;
    return acc;
  }, {} as Record<ProyectoEstado, number>);

  const chartData = Object.entries(projectStatusCounts).map(([status, count]) => ({
    status: statusTranslations[status as ProyectoEstado] || status,
    count: count,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Proyectos por Estado</CardTitle>
        <CardDescription>Distribución actual de todos los proyectos.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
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
