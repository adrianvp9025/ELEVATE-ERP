'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { EQUIPOS, USUARIOS, PROYECTOS } from '@/lib/data';
import { ArrowLeft, Save, Calendar as CalendarIcon, UploadCloud } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import type { TechnicalTask, TaskStatus } from '@/lib/types';


export function TaskForm({ task }: { task?: TechnicalTask }) {
  const router = useRouter();
  const { toast } = useToast();
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dueDate, setDueDate] = useState<Date | undefined>(task ? new Date(task.dueDate) : undefined);
  
  const tecnicos = USUARIOS.filter(u => u.rol === 'tecnico');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    setIsSubmitting(true);
    setTimeout(() => {
        toast({
            title: task ? 'Tarea Actualizada' : 'Tarea Creada',
            description: `La tarea técnica ha sido ${task ? 'actualizada' : 'creada'} exitosamente.`,
        });
        router.push('/dashboard/tasks');
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit}>
        <Card>
            <CardHeader>
                <CardTitle>Información de la Tarea</CardTitle>
                <CardDescription>Completa los detalles para asignar una nueva tarea o editar una existente.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                 <div className="space-y-2">
                    <Label htmlFor="title">Título de la Tarea</Label>
                    <Input id="title" placeholder="Ej: Mantenimiento preventivo Ascensor X" defaultValue={task?.title} required />
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="assignedTo">Técnico Asignado</Label>
                        <Select required defaultValue={task?.assignedTo}>
                        <SelectTrigger id="assignedTo">
                            <SelectValue placeholder="Selecciona un técnico" />
                        </SelectTrigger>
                        <SelectContent>
                            {tecnicos.map(t => (
                            <SelectItem key={t.id} value={t.id}>
                                {t.nombre}
                            </SelectItem>
                            ))}
                        </SelectContent>
                        </Select>
                    </div>
                     <div className="space-y-2">
                        <Label>Fecha Límite</Label>
                        <Popover>
                            <PopoverTrigger asChild>
                            <Button
                                variant={"outline"}
                                className={cn("w-full justify-start text-left font-normal", !dueDate && "text-muted-foreground")}
                            >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {dueDate ? format(dueDate, "PPP") : <span>Elige una fecha</span>}
                            </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                                <Calendar mode="single" selected={dueDate} onSelect={setDueDate} initialFocus />
                            </PopoverContent>
                        </Popover>
                    </div>
                </div>
                 <div className="grid md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <Label htmlFor="relatedEquipment">Equipo Relacionado (Opcional)</Label>
                        <Select defaultValue={task?.relatedEquipment}>
                            <SelectTrigger id="relatedEquipment"><SelectValue placeholder="Selecciona un equipo" /></SelectTrigger>
                            <SelectContent>{EQUIPOS.map(e => (<SelectItem key={e.id} value={e.id}>{e.nombre}</SelectItem>))}</SelectContent>
                        </Select>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="relatedProject">Proyecto Relacionado (Opcional)</Label>
                        <Select defaultValue={task?.relatedProject}>
                            <SelectTrigger id="relatedProject"><SelectValue placeholder="Selecciona un proyecto" /></SelectTrigger>
                            <SelectContent>{PROYECTOS.map(p => (<SelectItem key={p.id} value={p.id}>{p.nombre}</SelectItem>))}</SelectContent>
                        </Select>
                    </div>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="description">Descripción Detallada</Label>
                    <Textarea id="description" rows={5} placeholder="Describe las actividades a realizar..." defaultValue={task?.description} required/>
                </div>
                 <div className="space-y-2">
                    <Label>Adjuntar Archivos (Opcional)</Label>
                    <div className="flex items-center justify-center w-full">
                        <Label htmlFor="file-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-muted/50 hover:bg-muted">
                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                <UploadCloud className="w-8 h-8 mb-4 text-muted-foreground" />
                                <p className="mb-2 text-sm text-muted-foreground">
                                    <span className="font-semibold">Click para subir</span> o arrastra y suelta
                                </p>
                            </div>
                            <Input id="file-upload" type="file" className="hidden" />
                        </Label>
                    </div> 
                </div>
            </CardContent>
            <CardFooter className="flex justify-between">
                <Button variant="outline" type="button" onClick={() => router.back()}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Cancelar
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                    <Save className="mr-2 h-4 w-4" />
                    {isSubmitting ? 'Guardando...' : (task ? 'Guardar Cambios' : 'Crear Tarea')}
                </Button>
            </CardFooter>
        </Card>
    </form>
  );
}
