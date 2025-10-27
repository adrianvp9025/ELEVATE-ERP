'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { List, Sparkles, Loader2, ClipboardPlus } from 'lucide-react';
import type { TechnicalTask, User, Route } from '@/lib/types';
import { TechnicianRouteCard } from './technician-route-card';
import { useToast } from '@/hooks/use-toast';
import { suggestOptimalRouteAction } from '@/app/dashboard/logistics/actions';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';

interface RoutePlannerProps {
    unassignedTasks: TechnicalTask[];
    technicians: User[];
    routes: Route[];
    setRoutes: React.Dispatch<React.SetStateAction<Route[]>>;
}

export function RoutePlanner({ unassignedTasks, technicians, routes, setRoutes }: RoutePlannerProps) {
    const { toast } = useToast();
    const [isSuggesting, setIsSuggesting] = useState(false);
    const empresaId = getCurrentEmpresaId();
    const { EQUIPOS, ZONAS_DE_TRABAJO } = getCompanyData(empresaId);

    const handleSuggestRoutes = async () => {
        setIsSuggesting(true);
        const result = await suggestOptimalRouteAction({
            tasks: unassignedTasks.map(t => ({
                id: t.id,
                title: t.title,
                location: EQUIPOS.find(e => e.id === t.relatedEquipment)?.ubicacion || 'Ubicación Desconocida',
                estimatedDurationMinutes: t.durationMinutes || 60,
            })),
            technicians: technicians.map(t => ({
                id: t.id,
                name: t.nombre,
                startLocation: ZONAS_DE_TRABAJO.find(z => z.id === t.zonaTrabajoId)?.nombreZona || 'Base',
            }))
        });

        if (result.error) {
            toast({ variant: 'destructive', title: 'Error de IA', description: result.error });
        } else if (result.data) {
            // Apply the suggestion to the state
            const newRoutes: Route[] = result.data.optimizedRoutes.map(route => ({
                id: `route-${route.technicianId}`,
                technicianId: route.technicianId,
                date: new Date().toISOString(),
                status: 'planificada',
                totalDurationMinutes: route.totalEstimatedDurationMinutes,
                totalDistanceKm: 0, // Not provided by this AI model
                stops: route.taskIds.map((taskId, index) => ({
                    taskId: taskId,
                    order: index,
                    status: 'pendiente'
                }))
            }));
            setRoutes(newRoutes);
            toast({ title: 'Rutas Sugeridas Aplicadas', description: 'La IA ha planificado las rutas del día.' });
        }
        setIsSuggesting(false);
    };

    return (
        <Card className="h-full flex flex-col">
            <CardHeader>
                <CardTitle>Planificador de Rutas</CardTitle>
                <CardDescription>Asigna tareas y optimiza las rutas diarias.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col min-h-0">
                 <Tabs defaultValue="technicians" className="flex-1 flex flex-col">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="technicians">Técnicos</TabsTrigger>
                        <TabsTrigger value="unassigned">Tareas sin Asignar</TabsTrigger>
                    </TabsList>
                    <TabsContent value="technicians" className="flex-1 overflow-y-auto mt-2">
                        <div className="space-y-4">
                            {technicians.map(tech => {
                                const route = routes.find(r => r.technicianId === tech.id);
                                return <TechnicianRouteCard key={tech.id} technician={tech} route={route} tasks={unassignedTasks} />;
                            })}
                        </div>
                    </TabsContent>
                    <TabsContent value="unassigned" className="flex-1 overflow-y-auto mt-2">
                        <ScrollArea className="h-full pr-4">
                            <div className="space-y-3">
                            {unassignedTasks.map(task => (
                                <Card key={task.id} className="p-3">
                                    <p className="font-semibold text-sm">{task.title}</p>
                                    <p className="text-xs text-muted-foreground">{EQUIPOS.find(e => e.id === task.relatedEquipment)?.ubicacion}</p>
                                    <Button size="sm" variant="link" className="p-0 h-auto mt-1"><ClipboardPlus className="mr-2 h-4 w-4"/>Asignar Manualmente</Button>
                                </Card>
                            ))}
                             {unassignedTasks.length === 0 && (
                                <p className="text-center text-muted-foreground py-8">No hay tareas pendientes de asignar.</p>
                            )}
                            </div>
                        </ScrollArea>
                    </TabsContent>
                </Tabs>
                <Separator className="my-4"/>
                <Button onClick={handleSuggestRoutes} disabled={isSuggesting || unassignedTasks.length === 0} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                    {isSuggesting ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Sparkles className="mr-2 h-4 w-4" />}
                    Sugerir Rutas Óptimas (IA)
                </Button>
            </CardContent>
        </Card>
    );
}
