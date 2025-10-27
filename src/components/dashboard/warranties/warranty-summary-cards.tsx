'use client';

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ShieldCheck, ShieldAlert, ShieldX, Bell } from 'lucide-react';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';

export function WarrantySummaryCards() {
    const empresaId = getCurrentEmpresaId();
    const { GARANTIAS } = getCompanyData(empresaId);
    
    const activeWarranties = GARANTIAS.filter(g => g.estado === 'vigente').length;
    const expiringSoon = GARANTIAS.filter(g => g.estado === 'por_vencer').length;
    const expired = GARANTIAS.filter(g => g.estado === 'vencida').length;

    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Garantías Activas</CardTitle>
                    <ShieldCheck className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{activeWarranties}</div>
                    <p className="text-xs text-muted-foreground">Total de coberturas vigentes.</p>
                </CardContent>
             </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Próximas a Vencer</CardTitle>
                    <ShieldAlert className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-amber-600">{expiringSoon}</div>
                    <p className="text-xs text-muted-foreground">En los próximos 30 días.</p>
                </CardContent>
             </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Garantías Vencidas</CardTitle>
                    <ShieldX className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-destructive">{expired}</div>
                    <p className="text-xs text-muted-foreground">Equipos sin cobertura actual.</p>
                </CardContent>
             </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Alertas Generadas</CardTitle>
                    <Bell className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">5</div>
                    <p className="text-xs text-muted-foreground">Notificaciones de renovación enviadas.</p>
                </CardContent>
             </Card>
        </div>
    )
}
