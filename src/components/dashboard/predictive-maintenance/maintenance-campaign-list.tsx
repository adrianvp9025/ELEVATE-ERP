'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreHorizontal, Play, PlusCircle, Bot, User } from 'lucide-react';
import { MAINTENANCE_CAMPAIGNS } from '@/lib/data';
import type { MaintenanceCampaign, MaintenanceCampaignStatus } from '@/lib/types';

export function MaintenanceCampaignList() {
    const [campaigns, setCampaigns] = useState<MaintenanceCampaign[]>(MAINTENANCE_CAMPAIGNS);

    const getStatusBadgeVariant = (status: MaintenanceCampaignStatus) => {
        switch (status) {
            case 'completada': return 'default';
            case 'en_ejecucion': return 'secondary';
            case 'sugerida': return 'outline';
            case 'planificada': return 'secondary';
            case 'cancelada': return 'destructive';
            default: return 'outline';
        }
    };
    
    const getStatusText = (status: MaintenanceCampaignStatus) => {
        const map: Record<MaintenanceCampaignStatus, string> = {
            sugerida: 'Sugerida',
            planificada: 'Planificada',
            en_ejecucion: 'En Ejecución',
            completada: 'Completada',
            cancelada: 'Cancelada',
        };
        return map[status];
    }

    return (
        <Card>
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle>Campañas de Mantenimiento</CardTitle>
                        <CardDescription>
                            Listado de campañas sugeridas por la IA y creadas manualmente.
                        </CardDescription>
                    </div>
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Crear Campaña Manual
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Campaña</TableHead>
                                <TableHead>Tipo</TableHead>
                                <TableHead>Creada por</TableHead>
                                <TableHead className="text-center">Equipos</TableHead>
                                <TableHead className="text-center">Estado</TableHead>
                                <TableHead className="text-right">Acciones</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {campaigns.map(campaign => (
                                <TableRow key={campaign.id}>
                                    <TableCell>
                                        <p className="font-medium">{campaign.nombre}</p>
                                        <p className="text-xs text-muted-foreground">{campaign.descripcion.substring(0, 50)}...</p>
                                    </TableCell>
                                    <TableCell className="capitalize">{campaign.tipo}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            {campaign.creadaPor === 'ia' ? <Bot className="h-4 w-4 text-primary" /> : <User className="h-4 w-4" />}
                                            <span className="capitalize">{campaign.creadaPor === 'ia' ? 'IA' : 'Usuario'}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-center">{campaign.equipoIds.length}</TableCell>
                                    <TableCell className="text-center">
                                        <Badge variant={getStatusBadgeVariant(campaign.status)}>{getStatusText(campaign.status)}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent>
                                                <DropdownMenuItem disabled={campaign.status !== 'sugerida' && campaign.status !== 'planificada'}>
                                                    <Play className="mr-2 h-4 w-4" /> Lanzar Campaña
                                                </DropdownMenuItem>
                                                <DropdownMenuItem>Ver Detalles</DropdownMenuItem>
                                                <DropdownMenuItem>Editar</DropdownMenuItem>
                                                <DropdownMenuItem className="text-destructive">Cancelar</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    );
}
