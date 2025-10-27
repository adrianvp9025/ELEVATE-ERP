
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getCurrentEmpresaId } from '@/lib/auth';
import { DB_DATA } from '@/lib/data';
import { ArrowLeft, Save, Calendar as CalendarIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import type { TipoMantenimiento, PrioridadMantenimiento, Actividad, PlantillaMantenimiento } from '@/lib/types';


export function MaintenanceForm() {
  const router = useRouter();
  const { toast } = useToast();
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fechaProgramada, setFechaProgramada] = useState<Date | undefined>();
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>('');
  const [actividades, setActividades] = useState<Actividad[]>([]);

  const empresaId = getCurrentEmpresaId();
  const { EQUIPOS, USUARIOS, PLANTILLAS_MANTENIMIENTO } = DB_DATA[empresaId];
  const tecnicos = USUARIOS.filter(u => u.rol === 'tecnico');
  const coordinadores = USUARIOS.filter(u => u.rol === 'admin_regional' || u.rol === 'super_admin');

  useEffect(() => {
    if (selectedTemplateId) {
        const template = PLANTILLAS_MANTENIMIENTO.find(t => t.id === selectedTemplateId);
        if (template) {
            const newActivities: Actividad[] = template.campos.map(campo => ({
                id: `act-${campo.etiqueta.replace(/\s+/g, '-').toLowerCase()}`,
                nombre: campo.etiqueta,
                descripcion: `Tarea generada desde plantilla - ${campo.tipo}`,
                realizada: false,
            }));
            setActividades(newActivities);
        }
    } else {
        setActividades([]);
    }
  }, [selectedTemplateId, PLANTILLAS_MANTENIMIENTO]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    setIsSubmitting(true);
    setTimeout(() => {
        toast({
            title: 'Orden Creada',
            description: 'La nueva orden de mantenimiento ha sido programada.',
        });
        router.push('/dashboard/maintenance');
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit}>
        <Card>
            <CardHeader>
                <CardTitle>Información de la Orden de Mantenimiento</CardTitle>
                <CardDescription>Completa los detalles para crear una nueva orden.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="template">Plantilla de Mantenimiento (Opcional)</Label>
                    <Select value={selectedTemplateId} onValueChange={setSelectedTemplateId}>
                        <SelectTrigger id="template"><SelectValue placeholder="Usar plantilla..." /></SelectTrigger>
                        <SelectContent>
                             <SelectItem value="">Sin plantilla</SelectItem>
                            {PLANTILLAS_MANTENIMIENTO.map(p => (<SelectItem key={p.id} value={p.id}>{p.nombre}</SelectItem>))}
                        </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground">Seleccionar una plantilla cargará una lista de actividades predefinida.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="equipo">Equipo</Label>
                        <Select required>
                            <SelectTrigger id="equipo"><SelectValue placeholder="Selecciona un equipo" /></SelectTrigger>
                            <SelectContent>{EQUIPOS.map(e => (<SelectItem key={e.id} value={e.id}>{e.nombre}</SelectItem>))}</SelectContent>
                        </Select>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="tipo">Tipo de Mantenimiento</Label>
                        <Select required>
                            <SelectTrigger id="tipo"><SelectValue placeholder="Selecciona un tipo" /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="preventivo">Preventivo</SelectItem>
                                <SelectItem value="correctivo">Correctivo</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                 <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="tecnico">Técnico Asignado</Label>
                        <Select required>
                            <SelectTrigger id="tecnico"><SelectValue placeholder="Selecciona un técnico" /></SelectTrigger>
                            <SelectContent>{tecnicos.map(t => (<SelectItem key={t.id} value={t.id}>{t.nombre}</SelectItem>))}</SelectContent>
                        </Select>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="coordinador">Coordinador</Label>
                        <Select required>
                            <SelectTrigger id="coordinador"><SelectValue placeholder="Selecciona un coordinador" /></SelectTrigger>
                            <SelectContent>{coordinadores.map(c => (<SelectItem key={c.id} value={c.id}>{c.nombre}</SelectItem>))}</SelectContent>
                        </Select>
                    </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label>Fecha Programada</Label>
                        <Popover>
                            <PopoverTrigger asChild><Button variant={"outline"} className={cn("w-full justify-start text-left font-normal", !fechaProgramada && "text-muted-foreground")}><CalendarIcon className="mr-2 h-4 w-4" />{fechaProgramada ? format(fechaProgramada, "PPP") : <span>Elige una fecha</span>}</Button></PopoverTrigger>
                            <PopoverContent className="w-auto p-0"><Calendar mode="single" selected={fechaProgramada} onSelect={setFechaProgramada} initialFocus /></PopoverContent>
                        </Popover>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="prioridad">Prioridad</Label>
                        <Select required>
                            <SelectTrigger id="prioridad"><SelectValue placeholder="Selecciona una prioridad" /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="baja">Baja</SelectItem>
                                <SelectItem value="media">Media</SelectItem>
                                <SelectItem value="alta">Alta</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="descripcion">Descripción del Problema o Tarea</Label>
                    <Textarea id="descripcion" rows={4} placeholder="Ej: Falla en el sensor de puerta del piso 5, o Mantenimiento preventivo Q2..." required/>
                </div>
            </CardContent>
            <CardFooter className="flex justify-between">
                <Button variant="outline" type="button" onClick={() => router.back()}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Cancelar
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                    <Save className="mr-2 h-4 w-4" />
                    {isSubmitting ? 'Guardando...' : 'Crear Orden'}
                </Button>
            </CardFooter>
        </Card>
    </form>
  );
}

