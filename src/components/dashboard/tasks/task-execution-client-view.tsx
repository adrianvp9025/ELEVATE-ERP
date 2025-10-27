'use client';
import { useState, useEffect } from 'react';
import type { TechnicalTask, Geolocation } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { format, parseISO, differenceInMinutes } from 'date-fns';
import { es } from 'date-fns/locale';
import { CheckCircle, Clock, PlayCircle, QrCode, Square, User, Wrench, AlertTriangle, Send, MapPin } from 'lucide-react';
import { EQUIPOS, CLIENTES } from '@/lib/data';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';

interface TaskExecutionClientViewProps {
  initialTask: TechnicalTask;
}

export function TaskExecutionClientView({ initialTask }: TaskExecutionClientViewProps) {
  const [task, setTask] = useState(initialTask);
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [qrInput, setQrInput] = useState('');
  const [isScanned, setIsScanned] = useState(false);
  const { toast } = useToast();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const equipment = EQUIPOS.find(e => e.id === task.relatedEquipment);
  const client = CLIENTES.find(c => c.id === task.clienteId);

  const captureLocation = (callback: (location: Geolocation) => void) => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const geo: Geolocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude,
                };
                toast({ title: 'Ubicación capturada' });
                callback(geo);
            },
            () => {
                toast({ variant: 'destructive', title: 'Error de Ubicación', description: 'No se pudo obtener la ubicación. Por favor, habilita los permisos.' });
                // Fallback to allow continuing without location
                callback({ lat: 0, lng: 0 }); // Consider how to handle this case
            }
        );
    } else {
        toast({ variant: 'destructive', title: 'Geolocalización no soportada' });
        callback({ lat: 0, lng: 0 });
    }
};

  const handleScanQr = () => {
    if (qrInput.toLowerCase() === task.relatedEquipment?.toLowerCase()) {
      setIsScanned(true);
      toast({ title: 'Equipo verificado', description: 'El QR coincide con la tarea asignada.' });
    } else {
      toast({ variant: 'destructive', title: 'Error de verificación', description: 'El código QR no coincide con el equipo de esta tarea.' });
    }
    setIsQrModalOpen(false);
    setQrInput('');
  };

  const handleStartTask = () => {
    captureLocation((location) => {
        setTask(prev => ({
          ...prev,
          status: 'en_curso',
          actualStartTime: new Date().toISOString(),
          startLocation: location,
        }));
        toast({ title: 'Tarea Iniciada', description: `Se ha registrado el inicio de la tarea: ${task.title}` });
    });
  };

  const handleFinishTask = () => {
    captureLocation((location) => {
        setTask(prev => ({
          ...prev,
          status: 'finalizada',
          actualEndTime: new Date().toISOString(),
          endLocation: location,
        }));
        toast({ title: 'Tarea Finalizada', description: 'La tarea ha sido marcada como completada.' });
    });
  };

  const renderStatusPill = () => {
    if (task.status === 'finalizada') {
      return (
        <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-green-600">
                <CheckCircle className="h-5 w-5" />
                <span className="font-semibold">Tarea Finalizada</span>
            </div>
            {isClient && task.actualStartTime && task.actualEndTime && (
                 <span className="text-sm text-muted-foreground">
                    Duración: {differenceInMinutes(parseISO(task.actualEndTime), parseISO(task.actualStartTime))} min
                 </span>
            )}
        </div>
      );
    }
    if (task.status === 'en_curso') {
      return (
        <div className="flex items-center gap-2 text-blue-600 animate-pulse">
          <Clock className="h-5 w-5" />
          <span className="font-semibold">Tarea en Curso...</span>
        </div>
      );
    }
    return (
      <div className="flex items-center gap-2 text-amber-600">
        <PlayCircle className="h-5 w-5" />
        <span className="font-semibold">Pendiente de Inicio</span>
      </div>
    );
  };
  
  const canStartTask = isScanned && task.status === 'pendiente';
  const canFinishTask = task.status === 'en_curso';

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardDescription>Tarea Técnica #{task.id.split('-')[1]}</CardDescription>
              <CardTitle className="text-2xl mt-1">{task.title}</CardTitle>
            </div>
            <div>{renderStatusPill()}</div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="flex items-start gap-3"><User className="h-5 w-5 mt-1 text-primary" /><div><strong>Cliente:</strong><p>{client?.nombre}</p></div></div>
                <div className="flex items-start gap-3"><Wrench className="h-5 w-5 mt-1 text-primary" /><div><strong>Equipo:</strong><p>{equipment?.nombre} ({equipment?.ubicacion})</p></div></div>
            </div>
             <Separator />
            <div className="space-y-2">
                <h4 className="font-semibold">Descripción de la Tarea</h4>
                <p className="text-muted-foreground whitespace-pre-wrap">{task.description}</p>
            </div>
            {task.status !== 'pendiente' && (
                <Alert>
                    <CheckCircle className="h-4 w-4" />
                    <AlertTitle>Bitácora de Intervención</AlertTitle>
                    <AlertDescription>
                        {isClient && task.actualStartTime && task.startLocation && (
                             <p className="flex items-center gap-2">
                                <strong>Inicio:</strong> {format(parseISO(task.actualStartTime), "d MMM, yyyy HH:mm:ss", { locale: es })}
                                <span className="text-xs text-muted-foreground">({task.startLocation.lat.toFixed(4)}, {task.startLocation.lng.toFixed(4)})</span>
                             </p>
                        )}
                        {isClient && task.actualEndTime && task.endLocation && (
                             <p className="flex items-center gap-2">
                                <strong>Fin:</strong> {format(parseISO(task.actualEndTime), "d MMM, yyyy HH:mm:ss", { locale: es })}
                                <span className="text-xs text-muted-foreground">({task.endLocation.lat.toFixed(4)}, {task.endLocation.lng.toFixed(4)})</span>
                             </p>
                        )}
                    </AlertDescription>
                </Alert>
            )}
        </CardContent>
        <CardFooter className="bg-muted/50 p-4 border-t flex flex-col sm:flex-row gap-2 justify-end">
            <Button variant="destructive" className="w-full sm:w-auto"><AlertTriangle className="mr-2 h-4 w-4"/>Reportar Problema</Button>
            {task.status === 'pendiente' && (
                <>
                    <Button variant="secondary" onClick={() => setIsQrModalOpen(true)} disabled={isScanned} className="w-full sm:w-auto">
                        <QrCode className="mr-2 h-4 w-4"/>
                        {isScanned ? 'Equipo Verificado' : 'Escanear QR Equipo'}
                    </Button>
                    <Button onClick={handleStartTask} disabled={!canStartTask} className="w-full sm:w-auto">
                        <PlayCircle className="mr-2 h-4 w-4" />
                        Iniciar Tarea
                    </Button>
                </>
            )}
             {task.status === 'en_curso' && (
                <Button onClick={handleFinishTask} disabled={!canFinishTask} className="w-full sm:w-auto">
                    <Square className="mr-2 h-4 w-4" />
                    Finalizar Tarea
                </Button>
            )}
            {task.status === 'finalizada' && (
                <Button asChild className="w-full sm:w-auto">
                    <Link href={`/dashboard/reports/new`}>
                        <Send className="mr-2 h-4 w-4" />
                        Crear Reporte Técnico
                    </Link>
                </Button>
            )}
        </CardFooter>
      </Card>
      
      <Dialog open={isQrModalOpen} onOpenChange={setIsQrModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Verificar Equipo por QR</DialogTitle>
            <DialogDescription>
              Ingresa el identificador del equipo desde el código QR para continuar.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
             <Label htmlFor="qr-input">ID del Equipo</Label>
             <Input 
                id="qr-input" 
                value={qrInput} 
                onChange={e => setQrInput(e.target.value)} 
                placeholder="Ej: eq-001"
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsQrModalOpen(false)}>Cancelar</Button>
            <Button onClick={handleScanQr}>Verificar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
