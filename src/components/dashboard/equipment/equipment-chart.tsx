'use client';

import { Pie, PieChart, Cell } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import type { Equipo } from '@/lib/types';

const typeTranslations: Record<Equipo['tipo'], string> = {
  ascensor: 'Ascensores',
  escalera_mecanica: 'Escaleras Mecánicas',
  rampa: 'Rampas',
  montacargas: 'Montacargas'
};

const chartConfig = {
  ascensor: { label: 'Ascensores', color: 'hsl(var(--chart-1))' },
  escalera_mecanica: { label: 'Escaleras Mecánicas', color: 'hsl(var(--chart-2))' },
  rampa: { label: 'Rampas', color: 'hsl(var(--chart-3))' },
  montacargas: { label: 'Montacargas', color: 'hsl(var(--chart-4))' },
} satisfies ChartConfig;


export function EquipmentChart() {
  const empresaId = getCurrentEmpresaId();
  const { EQUIPOS } = getCompanyData(empresaId);

  const equipmentTypeCounts = EQUIPOS.reduce((acc, eq) => {
    acc[eq.tipo] = (acc[eq.tipo] || 0) + 1;
    return acc;
  }, {} as Record<Equipo['tipo'], number>);

  const chartData = Object.entries(equipmentTypeCounts).map(([type, count]) => ({
    name: typeTranslations[type as Equipo['tipo']],
    value: count,
    fill: `var(--color-${type})`
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Distribución de Equipos</CardTitle>
        <CardDescription>Equipos por tipo en toda la operación.</CardDescription>
      </CardHeader>
      <CardContent className="flex items-center justify-center">
        <ChartContainer config={chartConfig} className="mx-auto aspect-square h-[250px]">
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent nameKey="name" />} />
            <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} innerRadius={60} label>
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
