'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent } from '@/components/ui/card';
import { CalendarIcon, Save, Wand2, Loader2, Sparkles } from 'lucide-react';
import { format, parse } from 'date-fns';
import { es } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import type { CalendarEvent, CalendarEventType } from '@/lib/types';
import { estimateDurationAction } from '@/app/dashboard/calendar/actions';
import type { EstimateTaskDurationOutput } from '@/ai/flows/estimate-task-duration';
import { useToast } from '@/hooks/use-toast';

interface CalendarEventDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  event: Partial<CalendarEvent> | null;
  onSave: (event: CalendarEvent) => void;
}

export function CalendarEventDialog({ isOpen, onOpenChange, event, onSave }: CalendarEventDialogProps) {
  const empresaId = getCurrentEmpresaId();
  const { USUARIOS, EQUIPOS, PROYECTOS, CLIENTES } = getCompanyData(empresaId);

  const { toast } = useToast();
  const [title, setTitle] = useState('');
  const [type, setType] = useState<CalendarEventType>('tarea');
  const [date, setDate] = useState<Date | undefined>();
  const [startTime, setStartTime] = useState('09:00');
  const [duration, setDuration] = useState(60); // in minutes
  const [assignedTo, setAssignedTo] = useState<string | undefined>();
  const [relatedEquipment, setRelatedEquipment] = useState<string | undefined>();
  const [relatedProject, setRelatedProject] = useState<string | undefined>();
  const [clientId, setClientId] = useState<string | undefined>();
  
  const [isEstimating, setIsEstimating] = useState(false);
  const [estimation, setEstimation] = useState<EstimateTaskDurationOutput | null>(null);

  const fullStartDate = useMemo(() => {
    if (!date) return undefined;
    const [hours, minutes] = startTime.split(':').map(Number);
    const newDate = new Date(date);
    newDate.setHours(hours, minutes, 0, 0);
    return newDate;
  }, [date, startTime]);

  const fullEndDate = useMemo(() => {
    if (!fullStartDate) return undefined;
    return new Date(fullStartDate.getTime() + duration * 60000);
  }, [fullStartDate, duration]);

  const endTime = useMemo(() => {
    if (!fullEndDate) return '00:00';
    return format(fullEndDate, 'HH:mm');
  }, [fullEndDate]);

  useEffect(() => {
    if (event) {
      const start = event.start ? new Date(event.start) : new Date();
      setTitle(event.title || '');
      setType(event.type || 'tarea');
      setDate(start);
      setStartTime(format(start, 'HH:mm'));
      const eventDuration = event.end
        ? (new Date(event.end).getTime() - start.getTime()) / 60000
        : (event.durationMinutes || 60);
      setDuration(eventDuration);
      setAssignedTo(event.assignedTo);
      setRelatedEquipment(event.relatedEquipment);
      setRelatedProject(event.relatedProject);
      setClientId(event.clientId);
      setEstimation(null);
      setIsEstimating(false);
    } else {
      // Reset form for new event
      setTitle('');
      setType('tarea');
      setDate(new Date());
      setStartTime('09:00');
      setDuration(60);
      setAssignedTo(undefined);
      setRelatedEquipment(undefined);
      setRelatedProject(undefined);
      setClientId(undefined);
      setEstimation(null);
      setIsEstimating(false);
    }
  }, [event, isOpen]);

  const handleSave = () => {
    if (!title || !fullStartDate || !fullEndDate || !clientId) {
      toast({ variant: 'destructive', title: 'Error', description: 'Por favor, completa los campos requeridos.' });
      return;
    };

    const newOrUpdatedEvent: CalendarEvent = {
      id: event?.id || `event-${Date.now()}`,
      title,
      start: fullStartDate,
      end: fullEndDate,
      allDay: false,
      type,
      assignedTo,
      relatedEquipment,
      relatedProject,
      clientId,
      status: event?.status || 'pendiente',
      durationMinutes: duration,
    };
    onSave(newOrUpdatedEvent);
  };
  
  const technicians = USUARIOS.filter(u => u.rol === 'tecnico');

  const getEstimation = useCallback(async () => {
    if (!title || !type || title.length < 5) return;
    
    setIsEstimating(true);
    setEstimation(null);

    const result = await estimateDurationAction({
        taskTitle: title,
        taskType: type,
        equipmentType: EQUIPOS.find(e => e.id === relatedEquipment)?.tipo,
    });

    if (result.data) {
        setEstimation(result.data);
    } else if (result.error) {
        toast({
            variant: "destructive",
            title: "Error de Estimación",
            description: result.error,
        });
    }
    setIsEstimating(false);
  }, [title, type, relatedEquipment, toast, EQUIPOS]);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[520px]">
        <DialogHeader>
          <DialogTitle>{event?.id && event.id.startsWith('cal-') ? 'Editar Evento' : 'Crear Nuevo Evento'}</DialogTitle>
          <DialogDescription>
            Completa los detalles para programar una actividad en el calendario.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4 max-h-[70vh] overflow-y-auto pr-4">
          <div className="space-y-2">
            <Label htmlFor="title">Título del Evento</Label>
            <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Ej: Mantenimiento preventivo"/>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
                <Label htmlFor="type">Tipo</Label>
                <Select value={type} onValueChange={(v) => setType(v as CalendarEventType)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="tarea">Tarea</SelectItem>
                        <SelectItem value="proyecto">Hito de Proyecto</SelectItem>
                        <SelectItem value="mantenimiento">Mantenimiento</SelectItem>
                        <SelectItem value="pqrs">Ticket (PQRS)</SelectItem>
                    </SelectContent>
                </Select>
            </div>
             <div className="space-y-2">
                <Label>Fecha</Label>
                <Popover>
                    <PopoverTrigger asChild>
                        <Button
                            variant={"outline"}
                            className={cn("w-full justify-start text-left font-normal", !date && "text-muted-foreground")}>
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {date ? format(date, "PPP", { locale: es }) : <span>Elige una fecha</span>}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                        <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                    </PopoverContent>
                </Popover>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="start-time">Hora Inicio</Label>
              <Input id="start-time" type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="duration">Duración (min)</Label>
              <Input id="duration" type="number" step="15" min="15" value={duration} onChange={(e) => setDuration(Number(e.target.value))} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="end-time">Hora Fin</Label>
              <Input id="end-time" type="time" value={endTime} disabled />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="flex justify-between items-center">
              <span>Estimación de Duración (IA)</span>
              <Button size="sm" variant="ghost" onClick={getEstimation} disabled={isEstimating || title.length < 5}>
                {isEstimating ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Sparkles className="mr-2 h-4 w-4"/>}
                Calcular
              </Button>
            </Label>
            <Card className="bg-muted/50">
              <CardContent className="p-3 text-sm">
                {isEstimating && <div className="flex items-center text-muted-foreground"><Loader2 className="mr-2 h-4 w-4 animate-spin"/>Estimando...</div>}
                {!isEstimating && !estimation && <p className="text-muted-foreground">Completa el título y haz clic en calcular para obtener una sugerencia.</p>}
                {estimation && (
                  <div className="space-y-2">
                    <p>
                      <span className="font-semibold">{estimation.estimatedMinutes} minutos</span> sugeridos.
                    </p>
                    <p className="text-xs text-muted-foreground italic">Razón: {estimation.reasoning}</p>
                    <Button size="sm" variant="secondary" onClick={() => setDuration(estimation.estimatedMinutes)}>Aplicar sugerencia</Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

            <div className="space-y-2">
              <Label htmlFor="cliente">Cliente</Label>
                <Select value={clientId} onValueChange={setClientId}>
                    <SelectTrigger><SelectValue placeholder="Seleccionar cliente" /></SelectTrigger>
                    <SelectContent>
                        {CLIENTES.map(c => <SelectItem key={c.id} value={c.id}>{c.nombre}</SelectItem>)}
                    </SelectContent>
                </Select>
            </div>
           <div className="space-y-2">
                <Label htmlFor="assignedTo">Técnico Asignado</Label>
                <Select value={assignedTo} onValueChange={setAssignedTo}>
                    <SelectTrigger><SelectValue placeholder="Seleccionar técnico" /></SelectTrigger>
                    <SelectContent>
                        {technicians.map(t => <SelectItem key={t.id} value={t.id}>{t.nombre}</SelectItem>)}
                    </SelectContent>
                </Select>
            </div>
             <div className="space-y-2">
                <Label htmlFor="relatedEquipment">Equipo Relacionado (Opcional)</Label>
                <Select value={relatedEquipment} onValueChange={setRelatedEquipment} disabled={!clientId}>
                  <SelectTrigger><SelectValue placeholder={!clientId ? "Selecciona un cliente primero" : "Seleccionar equipo"} /></SelectTrigger>
                  <SelectContent>
                    {EQUIPOS.filter(e => e.clienteId === clientId).map(e => <SelectItem key={e.id} value={e.id}>{e.nombre}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="relatedProject">Proyecto Relacionado (Opcional)</Label>
                <Select value={relatedProject} onValueChange={setRelatedProject} disabled={!clientId}>
                  <SelectTrigger><SelectValue placeholder={!clientId ? "Selecciona un cliente primero" : "Seleccionar proyecto"} /></SelectTrigger>
                  <SelectContent>
                    {PROYECTOS.filter(p => p.clienteId === clientId).map(p => <SelectItem key={p.id} value={p.id}>{p.nombre}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
          <Button onClick={handleSave} disabled={!title || !clientId}>
            <Save className="mr-2 h-4 w-4" />
            Guardar Cambios
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
