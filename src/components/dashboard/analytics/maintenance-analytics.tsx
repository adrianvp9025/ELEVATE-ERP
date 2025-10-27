'use client';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DB_DATA } from '@/lib/data';
import { getCurrentEmpresaId } from '@/lib/auth';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { format, differenceInHours, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { Clock, Users, Check, FileDown } from 'lucide-react';
import Link from 'next/link';

export function MaintenanceAnalyticsDashboard() {
    const empresaId = getCurrentEmpresaId();
    const { ORDENES_MANTENIMIENTO, USUARIOS, EQUIPOS } = DB_DATA[empresaId];

    const completedOrders = ORDENES_MANTENIMIENTO.filter(o => o.estado === 'finalizado' || o.estado === 'cerrado');

    const avgDuration = completedOrders.reduce((acc, order) => {
        if (order.fechaInicio && order.fechaCierre) {
            return acc + differenceInHours(parseISO(order.fechaCierre), parseISO(order.fechaInicio));
        }
        return acc;
    }, 0) / (completedOrders.length || 1);

    const techWorkload = ORDENES_MANTENIMIENTO.reduce((acc, order) => {
        const techName = USUARIOS.find(u => u.id === order.tecnicoAsignadoId)?.nombre || 'Sin Asignar';
        acc[techName] = (acc[techName] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    const workloadData = Object.entries(techWorkload).map(([name, count]) => ({ name, ordenes: count }));

    const failingEquipment = ORDENES_MANTENIMIENTO
        .filter(o => o.tipo === 'correctivo')
        .reduce((acc, order) => {
            const equipmentName = EQUIPOS.find(e => e.id === order.equipoId)?.nombre || 'Desconocido';
            acc[equipmentName] = (acc[equipmentName] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
    
    const failingEquipmentData = Object.entries(failingEquipment).map(([name, fallos]) => ({ name, fallos }));

    return (
        <div className="space-y-6">
            <div className="flex justify-end gap-2">
                <Select>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Rango de Fechas" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="last7">Últimos 7 días</SelectItem>
                        <SelectItem value="last30">Últimos 30 días</SelectItem>
                        <SelectItem value="this_month">Este mes</SelectItem>
                        <SelectItem value="last_month">Mes pasado</SelectItem>
                    </SelectContent>
                </Select>
                <Button variant="outline"><FileDown className="mr-2 h-4 w-4"/>Exportar PDF</Button>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
                <Card>
                    <CardHeader><CardTitle>Órdenes Completadas</CardTitle></CardHeader>
                    <CardContent><p className="text-4xl font-bold">{completedOrders.length}</p></CardContent>
                </Card>
                <Card>
                    <CardHeader><CardTitle>Duración Promedio</CardTitle></CardHeader>
                    <CardContent><p className="text-4xl font-bold">{avgDuration.toFixed(1)} <span className="text-lg">horas</span></p></CardContent>
                </Card>
                <Card>
                    <CardHeader><CardTitle>Cumplimiento 1ra Visita</CardTitle></CardHeader>
                    <CardContent><p className="text-4xl font-bold">92%</p></CardContent>
                </Card>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Carga de Trabajo por Técnico</CardTitle>
                        <CardDescription>Total de órdenes asignadas a cada técnico.</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={workloadData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="ordenes" fill="hsl(var(--primary))" />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Equipos con Más Fallos</CardTitle>
                        <CardDescription>Equipos con más mantenimientos correctivos.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                             <BarChart data={failingEquipmentData} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis type="number" />
                                <YAxis dataKey="name" type="category" width={150} />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="fallos" fill="hsl(var(--destructive))" />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>
            <div className="text-center">
                 <Button variant="link" asChild>
                    <Link href="/dashboard/maintenance">Ver historial completo de órdenes</Link>
                </Button>
            </div>
        </div>
    )
}
