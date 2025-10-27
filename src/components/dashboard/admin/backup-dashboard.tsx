'use client';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Download, RotateCcw, Trash2, PlusCircle, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import type { Backup, BackupStatus } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { BackupRestoreModal } from './backup-restore-modal';
import { Skeleton } from '@/components/ui/skeleton';

export function BackupDashboard() {
    const empresaId = getCurrentEmpresaId();
    const { BACKUPS_DATA, CLIENTES } = getCompanyData(empresaId);
    
    const [backups, setBackups] = useState<Backup[]>(BACKUPS_DATA);
    const [selectedBackup, setSelectedBackup] = useState<Backup | null>(null);
    const [isRestoreModalOpen, setIsRestoreModalOpen] = useState(false);
    const { toast } = useToast();
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    const getStatusInfo = (status: BackupStatus) => {
        switch (status) {
            case 'completado': return { variant: 'default', icon: <CheckCircle className="mr-2 h-4 w-4" />, text: 'Completado' };
            case 'en_progreso': return { variant: 'secondary', icon: <Loader2 className="mr-2 h-4 w-4 animate-spin" />, text: 'En Progreso' };
            case 'fallido': return { variant: 'destructive', icon: <XCircle className="mr-2 h-4 w-4" />, text: 'Fallido' };
            default: return { variant: 'outline', icon: <></>, text: 'Desconocido' };
        }
    };

    const handleRestore = (backup: Backup) => {
        setSelectedBackup(backup);
        setIsRestoreModalOpen(true);
    };
    
    const handleCreateBackup = () => {
        toast({
            title: 'Iniciando Backup',
            description: 'Se ha iniciado un nuevo proceso de copia de seguridad manual.',
        });
    }

    return (
        <Card>
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle>Historial de Backups</CardTitle>
                        <CardDescription>
                           Gestiona las copias de seguridad. Selecciona una para restaurar o eliminar.
                        </CardDescription>
                    </div>
                    <div className="flex gap-2">
                        <Select defaultValue="empresa-1">
                            <SelectTrigger className="w-[200px]">
                                <SelectValue placeholder="Seleccionar cliente" />
                            </SelectTrigger>
                            <SelectContent>
                                {CLIENTES.map(c => <SelectItem key={c.id} value={c.id}>{c.nombre}</SelectItem>)}
                            </SelectContent>
                        </Select>
                        <Button onClick={handleCreateBackup}>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Crear Backup Manual
                        </Button>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                 <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Fecha</TableHead>
                                <TableHead>Iniciado por</TableHead>
                                <TableHead>Módulos</TableHead>
                                <TableHead>Tamaño</TableHead>
                                <TableHead>Estado</TableHead>
                                <TableHead className="text-right">Acciones</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {backups.map(backup => {
                                const statusInfo = getStatusInfo(backup.status);
                                return (
                                <TableRow key={backup.id}>
                                    <TableCell className="font-medium">
                                        {isClient ? format(parseISO(backup.fecha), "d MMM yyyy, HH:mm:ss", { locale: es }) : <Skeleton className="h-4 w-32" />}
                                    </TableCell>
                                    <TableCell className="text-muted-foreground">{backup.usuarioId}</TableCell>
                                    <TableCell className="text-muted-foreground capitalize">{backup.modulos.join(', ')}</TableCell>
                                    <TableCell>{backup.tamanoGB.toFixed(2)} GB</TableCell>
                                    <TableCell>
                                        <Badge variant={statusInfo.variant}>
                                            {statusInfo.icon} {statusInfo.text}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon" disabled={backup.status !== 'completado'}><MoreHorizontal className="h-4 w-4" /></Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent>
                                                <DropdownMenuItem onClick={() => handleRestore(backup)}><RotateCcw className="mr-2 h-4 w-4" /> Restaurar</DropdownMenuItem>
                                                <DropdownMenuItem><Download className="mr-2 h-4 w-4" /> Descargar</DropdownMenuItem>
                                                <DropdownMenuItem className="text-destructive"><Trash2 className="mr-2 h-4 w-4" /> Eliminar</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            )})}
                        </TableBody>
                    </Table>
                </div>
                {selectedBackup && (
                    <BackupRestoreModal 
                        isOpen={isRestoreModalOpen}
                        onOpenChange={setIsRestoreModalOpen}
                        backup={selectedBackup}
                    />
                )}
            </CardContent>
        </Card>
    );
}
