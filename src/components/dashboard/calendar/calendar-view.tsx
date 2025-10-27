'use client';

import { useState, useMemo, useCallback, useEffect } from 'react';
import { Calendar, dateFnsLocalizer, Views, type Event as BigCalendarEvent } from 'react-big-calendar';
import withDragAndDrop, { type withDragAndDropProps } from 'react-big-calendar/lib/addons/dragAndDrop';
import { format, parse, startOfWeek, getDay, isBefore, startOfToday } from 'date-fns';
import { es } from 'date-fns/locale';
import { PlusCircle, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import type { CalendarEvent, TechnicalTask } from '@/lib/types';
import { CalendarEventDialog } from './calendar-event-dialog';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { GoogleSyncButton } from './google-sync-button';
import 'react-big-calendar/lib/css/react-big-calendar.css';


const locales = {
  'es': es,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: () => startOfWeek(new Date(), { weekStartsOn: 1 }),
  getDay,
  locales,
});

const DnDCalendar = withDragAndDrop(Calendar);

export function CalendarView() {
  const { toast } = useToast();
  
  const empresaId = getCurrentEmpresaId();
  const { CALENDAR_EVENTS, USUARIOS, CLIENTES, TAREAS_TECNICAS } = getCompanyData(empresaId);
  
  const initialEvents = useMemo(() => CALENDAR_EVENTS.map(event => ({
    ...event,
    start: new Date(event.start),
    end: event.end ? new Date(event.end) : new Date(event.start),
    allDay: event.allDay ?? false,
  }) as CalendarEvent), [CALENDAR_EVENTS]);
  
  const [events, setEvents] = useState<CalendarEvent[]>(initialEvents);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<Partial<CalendarEvent> | null>(null);

  const [technicianFilter, setTechnicianFilter] = useState('all');
  const [clientFilter, setClientFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const filteredEvents = useMemo(() => {
    return events
      .filter(event => technicianFilter === 'all' || event.assignedTo === technicianFilter)
      .filter(event => clientFilter === 'all' || event.clientId === clientFilter)
      .filter(event => typeFilter === 'all' || event.type === typeFilter);
  }, [events, technicianFilter, clientFilter, typeFilter]);

  const technicians = USUARIOS.filter(u => u.rol === 'tecnico');
  // Simular rol de usuario para permisos
  const userRole = 'admin_regional';
  const canEdit = userRole === 'admin_regional' || userRole === 'super_admin';

  const handleEventDrop: withDragAndDropProps['onEventDrop'] = ({ event, start, end }) => {
    const calendarEvent = event as CalendarEvent;
    
    if (!canEdit) {
      toast({ title: 'Permiso denegado', description: 'No tienes permiso para reprogramar eventos.', variant: 'destructive' });
      return;
    }
    
    if (isBefore(start, startOfToday())) {
      toast({ title: 'Acción no permitida', description: 'No se pueden mover eventos a fechas pasadas.', variant: 'destructive' });
      return;
    }
    
    // Sincronizar con datos de Tareas Técnicas
    const taskIndex = TAREAS_TECNICAS.findIndex(t => `cal-task-${t.id}` === calendarEvent.id);
    if (taskIndex !== -1) {
        const originalTask = TAREAS_TECNICAS[taskIndex];
        TAREAS_TECNICAS[taskIndex] = {
            ...originalTask,
            dueDate: (start as Date).toISOString(),
            rescheduleCount: (originalTask.rescheduleCount || 0) + 1,
            updatedAt: new Date().toISOString(),
        };
    } else {
        // En una app real, aquí manejaríamos otros tipos de eventos (proyectos, etc)
        console.warn(`No se encontró la tarea técnica para el evento de calendario ${calendarEvent.id}`);
    }

    const idx = events.findIndex(e => e.id === calendarEvent.id);
    if (idx === -1) return;
    
    const updatedEvent: CalendarEvent = { ...events[idx], start: start as Date, end: end as Date };
    const nextEvents = [...events];
    nextEvents.splice(idx, 1, updatedEvent);
    setEvents(nextEvents);

    toast({
      title: 'Tarea Reprogramada',
      description: `"${updatedEvent.title}" se ha movido al ${format(start as Date, "PPPp", { locale: es })}. Se ha notificado al técnico.`,
    });
  };

  const handleSelectEvent = useCallback((event: object) => {
    const fullEvent = events.find(e => e.id === (event as CalendarEvent).id) || null;
    setSelectedEvent(fullEvent);
    setIsDialogOpen(true);
  }, [events]);
  
  const handleSelectSlot = useCallback((slotInfo: { start: Date; end: Date }) => {
    if (!canEdit) {
        toast({ title: 'Permiso denegado', description: 'No tienes permiso para crear eventos.', variant: 'destructive'});
        return;
    }
    setSelectedEvent({ start: slotInfo.start, end: slotInfo.end });
    setIsDialogOpen(true);
  }, [canEdit, toast]);

  const handleSaveEvent = (eventData: CalendarEvent) => {
    const isEditing = eventData.id.startsWith('cal-');

    if (isEditing) {
      // Lógica de edición
      const originalTaskIndex = TAREAS_TECNICAS.findIndex(t => `cal-task-${t.id}` === eventData.id);
      if(originalTaskIndex !== -1) {
          TAREAS_TECNICAS[originalTaskIndex] = {
              ...TAREAS_TECNICAS[originalTaskIndex],
              title: eventData.title,
              assignedTo: eventData.assignedTo || TAREAS_TECNICAS[originalTaskIndex].assignedTo,
              dueDate: eventData.start.toISOString(),
              relatedEquipment: eventData.relatedEquipment,
              relatedProject: eventData.relatedProject,
              clientId: eventData.clientId || TAREAS_TECNICAS[originalTaskIndex].clientId
          };
      }
      setEvents(events.map(e => e.id === eventData.id ? eventData : e));
      toast({ title: 'Evento Actualizado', description: 'Los detalles del evento han sido guardados.'});
    } else {
      // Lógica de creación
      const newTaskId = `task-${Date.now()}`;
      const newTask: TechnicalTask = {
          id: newTaskId,
          title: eventData.title,
          description: `Tarea creada desde el calendario el ${format(new Date(), 'PPP')}.`,
          assignedTo: eventData.assignedTo || '',
          clienteId: eventData.clientId || '',
          dueDate: eventData.start.toISOString(),
          status: 'pendiente',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          attachments: [],
          rescheduleCount: 0,
          relatedEquipment: eventData.relatedEquipment,
          relatedProject: eventData.relatedProject,
      };
      TAREAS_TECNICAS.push(newTask);

      const newCalendarEvent: CalendarEvent = {
        ...eventData,
        id: `cal-task-${newTaskId}`,
        start: new Date(newTask.dueDate),
        end: eventData.end || new Date(new Date(newTask.dueDate).getTime() + 60 * 60000),
        allDay: false,
      };
      setEvents([...events, newCalendarEvent]);
      toast({ title: 'Tarea Creada y Asignada', description: `La nueva tarea ha sido creada y se ha notificado al técnico ${USUARIOS.find(u => u.id === newTask.assignedTo)?.nombre}.`});
    }
    setIsDialogOpen(false);
    setSelectedEvent(null);
  };
  
  const resetFilters = () => {
      setTechnicianFilter('all');
      setClientFilter('all');
      setTypeFilter('all');
      toast({ title: 'Filtros Restablecidos' });
  }

  const eventStyleGetter = (event: object) => {
      const calEvent = event as CalendarEvent;
      let backgroundColor = 'hsl(var(--primary))';
      switch (calEvent.type) {
        case 'tarea': backgroundColor = 'hsl(var(--chart-1))'; break;
        case 'proyecto': backgroundColor = 'hsl(var(--chart-2))'; break;
        case 'mantenimiento': backgroundColor = 'hsl(var(--chart-3))'; break;
        case 'pqrs': backgroundColor = 'hsl(var(--destructive))'; break;
      }
      return {
          style: {
              backgroundColor,
              borderRadius: '5px',
              color: 'white',
              border: '0px',
              display: 'block',
              opacity: isBefore(calEvent.start, startOfToday()) ? 0.6 : 1,
              pointerEvents: isBefore(calEvent.start, startOfToday()) ? 'none' : 'auto',
          }
      };
  }

  return (
    <div className="bg-card p-4 rounded-lg shadow-sm h-[85vh] flex flex-col">
       <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
          <div className="flex flex-wrap items-center gap-2">
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-full sm:w-[160px]"><SelectValue placeholder="Filtrar por tipo" /></SelectTrigger>
                  <SelectContent>
                      <SelectItem value="all">Todos los tipos</SelectItem>
                      <SelectItem value="tarea">Tarea</SelectItem>
                      <SelectItem value="proyecto">Proyecto</SelectItem>
                      <SelectItem value="mantenimiento">Mantenimiento</SelectItem>
                      <SelectItem value="pqrs">Ticket (PQRS)</SelectItem>
                  </SelectContent>
              </Select>
              <Select value={technicianFilter} onValueChange={setTechnicianFilter}>
                  <SelectTrigger className="w-full sm:w-[160px]"><SelectValue placeholder="Filtrar por técnico" /></SelectTrigger>
                  <SelectContent>
                      <SelectItem value="all">Todos los técnicos</SelectItem>
                      {technicians.map(t => <SelectItem key={t.id} value={t.id}>{t.nombre}</SelectItem>)}
                  </SelectContent>
              </Select>
               <Select value={clientFilter} onValueChange={setClientFilter}>
                  <SelectTrigger className="w-full sm:w-[160px]"><SelectValue placeholder="Filtrar por cliente" /></SelectTrigger>
                  <SelectContent>
                      <SelectItem value="all">Todos los clientes</SelectItem>
                      {CLIENTES.map(c => <SelectItem key={c.id} value={c.id}>{c.nombre}</SelectItem>)}
                  </SelectContent>
              </Select>
              <Button variant="ghost" onClick={resetFilters}>
                <RotateCcw className="mr-2 h-4 w-4" />
                Restablecer
              </Button>
          </div>
           <div className="flex items-center gap-2">
            <GoogleSyncButton />
            <Button onClick={() => handleSelectSlot({start: new Date(), end: new Date()})} disabled={!canEdit}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Crear Evento
            </Button>
           </div>
        </div>
      
      {!isClient ? (
        <Skeleton className="flex-1 rounded-lg" />
      ) : (
        <DnDCalendar
            defaultDate={new Date()}
            defaultView={Views.MONTH}
            events={filteredEvents}
            localizer={localizer}
            onEventDrop={handleEventDrop}
            onSelectEvent={handleSelectEvent}
            onSelectSlot={handleSelectSlot}
            resizable={canEdit}
            selectable
            culture='es'
            messages={{
                next: "Siguiente",
                previous: "Anterior",
                today: "Hoy",
                month: "Mes",
                week: "Semana",
                day: "Día",
                agenda: "Agenda",
                date: "Fecha",
                time: "Hora",
                event: "Evento",
                noEventsInRange: "No hay eventos en este rango.",
                showMore: total => `+ Ver más (${total})`
            }}
            className="flex-1"
            eventPropGetter={eventStyleGetter}
            draggableAccessor={() => canEdit}
        />
      )}
      <CalendarEventDialog 
            isOpen={isDialogOpen} 
            onOpenChange={setIsDialogOpen} 
            event={selectedEvent}
            onSave={handleSaveEvent} 
        />
    </div>
  );
}
