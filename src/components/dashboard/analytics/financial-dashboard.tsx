'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { FinancialSummaryCards } from './financial-summary-cards';
import { IncomeExpenseChart } from './income-expense-chart';
import { CostByCategoryChart } from './cost-by-category-chart';
import { ProfitabilityByProjectChart } from './profitability-by-project-chart';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CostEntryForm } from './cost-entry-form';

export function FinancialDashboard() {
    const empresaId = getCurrentEmpresaId();
    const { ZONAS_DE_TRABAJO, CLIENTES, USUARIOS } = getCompanyData(empresaId);

    const [zoneFilter, setZoneFilter] = useState('all');
    const [clientFilter, setClientFilter] = useState('all');
    
    const technicians = USUARIOS.filter(u => u.rol === 'tecnico');

    const resetFilters = () => {
        setZoneFilter('all');
        setClientFilter('all');
    }

    return (
        <Tabs defaultValue="overview">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <TabsList>
                    <TabsTrigger value="overview">Resumen General</TabsTrigger>
                    <TabsTrigger value="entry">Registrar Movimiento</TabsTrigger>
                </TabsList>
                <div className="flex items-center gap-2">
                    <Select value={zoneFilter} onValueChange={setZoneFilter}>
                        <SelectTrigger className="w-full sm:w-[160px]"><SelectValue placeholder="Filtrar por Zona" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Todas las Zonas</SelectItem>
                            {ZONAS_DE_TRABAJO.map(z => <SelectItem key={z.id} value={z.id}>{z.nombreZona}</SelectItem>)}
                        </SelectContent>
                    </Select>
                    <Select value={clientFilter} onValueChange={setClientFilter}>
                        <SelectTrigger className="w-full sm:w-[160px]"><SelectValue placeholder="Filtrar por Cliente" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Todos los Clientes</SelectItem>
                            {CLIENTES.map(c => <SelectItem key={c.id} value={c.id}>{c.nombre}</SelectItem>)}
                        </SelectContent>
                    </Select>
                     <Button variant="ghost" onClick={resetFilters}>Restablecer</Button>
                </div>
            </div>

            <TabsContent value="overview" className="mt-6 space-y-6">
                <FinancialSummaryCards />
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    <div className="lg:col-span-2"><IncomeExpenseChart /></div>
                    <CostByCategoryChart />
                </div>
                 <ProfitabilityByProjectChart />
            </TabsContent>
            <TabsContent value="entry" className="mt-6">
                <CostEntryForm />
            </TabsContent>
        </Tabs>
    )
}
