'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { MapPin, User, Route, CircleDot, AlertTriangle } from 'lucide-react';
import Image from 'next/image';
import type { TechnicalTask, User as Technician, Route as TechnicianRoute } from '@/lib/types';
import { cn } from '@/lib/utils';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import React, { useState, useEffect } from 'react';


interface LogisticsMapViewProps {
    tasks: TechnicalTask[];
    routes: TechnicianRoute[];
    technicians: Technician[];
}

interface PinPosition {
    top: string;
    left: string;
}

const mapStatuses = {
    on_task: {
        label: 'En Servicio',
        color: 'text-destructive', 
        icon: <CircleDot className="h-5 w-5" />
    },
    on_route: {
        label: 'En Ruta',
        color: 'text-blue-500',
        icon: <Route className="h-5 w-5" />
    },
    available: {
        label: 'Disponible',
        color: 'text-green-500',
        icon: <User className="h-5 w-5" />
    },
    unassigned: {
        label: 'Tarea sin asignar',
        color: 'text-amber-500',
        icon: <AlertTriangle className="h-5 w-5" />
    }
}

export function LogisticsMapView({ tasks, routes, technicians }: LogisticsMapViewProps) {
    const empresaId = getCurrentEmpresaId();
    const { TAREAS_TECNICAS } = getCompanyData(empresaId);

    const [pinPositions, setPinPositions] = useState<Record<string, PinPosition>>({});

    useEffect(() => {
        const newPositions: Record<string, PinPosition> = {};
        
        const unassignedTasks = tasks.filter(t => !routes.some(r => r.stops.some(s => s.taskId === t.id)));
        unassignedTasks.forEach(task => {
            newPositions[`task-${task.id}`] = {
                top: `${Math.random() * 80 + 10}%`,
                left: `${Math.random() * 80 + 10}%`,
            };
        });

        technicians.forEach(tech => {
            newPositions[`tech-${tech.id}`] = {
                top: `${Math.random() * 80 + 10}%`,
                left: `${Math.random() * 80 + 10}%`,
            };
        });
        
        setPinPositions(newPositions);
    }, [tasks, technicians, routes]);

    const getTechnicianStatus = (technician: Technician) => {
        const assignedRoute = routes.find(r => r.technicianId === technician.id);
        if (assignedRoute) {
            const allAssignedTasks = TAREAS_TECNICAS.filter(t => t.assignedTo === technician.id);
            const activeTask = allAssignedTasks.find(t => t.status === 'en_curso');
            if (activeTask) return 'on_task';
            if (assignedRoute.status === 'en_curso') return 'on_route';
        }
        return 'available';
    };

    return (
        <Card className="h-full">
            <CardContent className="p-0 h-full">
                 <TooltipProvider>
                    <div className="relative w-full h-full bg-muted rounded-lg overflow-hidden">
                        <Image 
                            src="https://placehold.co/1200x800.png"
                            alt="Mapa de la ciudad con rutas"
                            layout="fill"
                            objectFit="cover"
                            className="opacity-30"
                            data-ai-hint="city map routes"
                        />
                         <div className="absolute inset-0">
                            {/* Render simulated pins for unassigned tasks */}
                            {tasks.filter(t => !routes.some(r => r.stops.some(s => s.taskId === t.id))).map(task => {
                                const position = pinPositions[`task-${task.id}`];
                                if (!position) return null;
                                return (
                                <Tooltip key={`pin-${task.id}`}>
                                    <TooltipTrigger asChild>
                                         <div className="absolute transform -translate-x-1/2 -translate-y-1/2" style={position}>
                                            <AlertTriangle className="h-6 w-6 text-amber-500 animate-pulse" />
                                        </div>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p className="font-bold">Tarea sin asignar</p>
                                        <p>{task.title}</p>
                                    </TooltipContent>
                                </Tooltip>
                            )})}
                            {/* Render simulated pins for technicians */}
                            {technicians.map(tech => {
                                const status = getTechnicianStatus(tech);
                                const statusInfo = mapStatuses[status];
                                const position = pinPositions[`tech-${tech.id}`];
                                if (!position) return null;
                                return (
                                    <Tooltip key={`tech-${tech.id}`}>
                                        <TooltipTrigger asChild>
                                            <div className="absolute transform -translate-x-1/2 -translate-y-1/2" style={position}>
                                                <div className={cn("h-8 w-8 rounded-full bg-background border-2 flex items-center justify-center shadow-lg", statusInfo.color.replace('text-', 'border-'))}>
                                                    {statusInfo.icon}
                                                </div>
                                            </div>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <div className="flex items-center gap-3">
                                                <Avatar>
                                                    <AvatarImage src="https://placehold.co/40x40.png" alt={tech.nombre} data-ai-hint="person avatar" />
                                                    <AvatarFallback>{tech.nombre.substring(0,2)}</AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <p className="font-bold">{tech.nombre}</p>
                                                    <p className={cn("text-sm", statusInfo.color)}>{statusInfo.label}</p>
                                                </div>
                                            </div>
                                        </TooltipContent>
                                    </Tooltip>
                                )
                            })}
                         </div>
                         <Card className="absolute top-4 right-4 bg-background/90 p-3 shadow-lg w-48">
                            <CardHeader className="p-0 mb-2">
                                <CardTitle className="text-sm">Leyenda del Mapa</CardTitle>
                            </CardHeader>
                            <CardContent className="p-0 space-y-2 text-xs">
                                {Object.values(mapStatuses).map(status => (
                                     <div key={status.label} className="flex items-center gap-2">
                                        <div className={cn("h-4 w-4 flex items-center justify-center", status.color)}>
                                            {React.cloneElement(status.icon, { className: 'h-4 w-4' })}
                                        </div>
                                        <span>{status.label}</span>
                                     </div>
                                ))}
                            </CardContent>
                        </Card>
                    </div>
                 </TooltipProvider>
            </CardContent>
        </Card>
    );
}
