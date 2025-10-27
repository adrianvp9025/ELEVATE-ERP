'use client';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import type { User, Route, TechnicalTask } from '@/lib/types';
import { Clock, MapPin, ChevronsUpDown, Route as RouteIcon, CircleDot } from 'lucide-react';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';

interface TechnicianRouteCardProps {
    technician: User;
    route?: Route;
    tasks: TechnicalTask[];
}

export function TechnicianRouteCard({ technician, route, tasks }: TechnicianRouteCardProps) {
    const empresaId = getCurrentEmpresaId();
    const { TAREAS_TECNICAS, EQUIPOS } = getCompanyData(empresaId);

    const allAssignedTasks = TAREAS_TECNICAS.filter(t => t.assignedTo === technician.id);
    const inProgressTask = allAssignedTasks.find(t => t.status === 'en_curso');

    const getTechnicianStatus = () => {
        if(inProgressTask) {
            return { text: 'En Tarea', variant: 'default', icon: <CircleDot className="text-green-500" /> };
        }
        if(route && route.status === 'en_curso') {
            return { text: 'En Ruta', variant: 'secondary', icon: <RouteIcon /> };
        }
        return { text: 'Disponible', variant: 'outline', icon: null };
    }

    const technicianStatus = getTechnicianStatus();
    const assignedTasks = route ? TAREAS_TECNICAS.filter(t => route.stops.some(s => s.taskId === t.id)) : [];

    return (
        <Card className="bg-muted/30">
            <CardHeader className="flex flex-row items-center gap-4 space-y-0 p-4">
                <Avatar>
                    <AvatarImage src={`https://placehold.co/40x40.png`} data-ai-hint="person avatar" />
                    <AvatarFallback>{technician.nombre.slice(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                    <CardTitle className="text-base">{technician.nombre}</CardTitle>
                </div>
                <Badge variant={technicianStatus.variant} className="capitalize flex items-center gap-1">
                    {technicianStatus.icon} {technicianStatus.text}
                </Badge>
            </CardHeader>
            <Collapsible>
                <CardContent className="p-4 pt-0">
                    {route ? (
                        <>
                             <div className="flex justify-between text-xs text-muted-foreground mb-2">
                                <div className="flex items-center gap-1"><Clock /> {route.totalDurationMinutes} min</div>
                                <div className="flex items-center gap-1"><RouteIcon /> {route.stops.length} paradas</div>
                            </div>
                            <div className="space-y-2">
                                {/* This is a placeholder for a drag-and-drop list */}
                                {assignedTasks.map((task, index) => (
                                    <div key={task.id} className="flex items-start gap-2 p-2 bg-background rounded-md border text-sm">
                                        <span className="font-bold text-primary">{index + 1}.</span>
                                        <div className="flex-1">
                                            <p className="font-medium leading-tight">{task.title}</p>
                                            <p className="text-xs text-muted-foreground flex items-center gap-1"><MapPin className="h-3 w-3" /> {EQUIPOS.find(e => e.id === task.relatedEquipment)?.ubicacion || 'N/A'}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    ) : (
                         <p className="text-sm text-center text-muted-foreground py-4">Sin ruta asignada para hoy.</p>
                    )}
                </CardContent>
                {route && (
                    <CardFooter className="p-2 pt-0">
                        <CollapsibleTrigger asChild>
                            <Button variant="ghost" size="sm" className="w-full">
                                <ChevronsUpDown className="mr-2 h-4 w-4" />
                                Ver/Ocultar Paradas
                            </Button>
                        </CollapsibleTrigger>
                    </CardFooter>
                )}
            </Collapsible>
        </Card>
    );
}
