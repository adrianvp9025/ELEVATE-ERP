'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { ArrowLeft, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import type { TipoServicioProyecto } from '@/lib/types';


export function ProjectForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [nombre, setNombre] = useState('');
  const [clienteId, setClienteId] = useState('');
  const [tipoServicio, setTipoServicio] = useState<TipoServicioProyecto | ''>('');
  const [fechaInicio, setFechaInicio] = useState<Date | undefined>();
  const [fechaFin, setFechaFin] = useState<Date | undefined>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const empresaId = getCurrentEmpresaId();
  const { CLIENTES, USUARIOS } = getCompanyData(empresaId);
  const tecnicos = USUARIOS.filter(u => u.rol === 'tecnico');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clienteId || !nombre || !tipoServicio || !fechaInicio || !fechaFin) {
      toast({
        variant: 'destructive',
        title: 'Campos incompletos',
        description: 'Por favor, completa todos los campos requeridos.',
      });
      return;
    }
    
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
        toast({
            title: 'Proyecto Creado',
            description: 'El proyecto ha sido creado y está listo para ser gestionado.',
        });
        router.push('/dashboard/projects');
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit}>
        <div className="grid gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Información General del Proyecto</CardTitle>
                    <CardDescription>Completa los detalles básicos para iniciar el proyecto.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="nombre">Nombre del Proyecto</Label>
                        <Input id="nombre" placeholder="Ej: Instalación Ascensor Torre Empresarial" value={nombre} onChange={e => setNombre(e.target.value)} />
                    </div>
                     <div className="grid md:grid-cols-2 gap-6">
                         <div className="space-y-2">
                            <Label htmlFor="cliente">Cliente</Label>
                            <Select value={clienteId} onValueChange={setClienteId}>
                            <SelectTrigger id="cliente">
                                <SelectValue placeholder="Selecciona un cliente" />
                            </SelectTrigger>
                            <SelectContent>
                                {CLIENTES.map(cliente => (
                                <SelectItem key={cliente.id} value={cliente.id}>
                                    {cliente.nombre}
                                </SelectItem>
                                ))}
                            </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="tipo-servicio">Tipo de Servicio</Label>
                            <Select value={tipoServicio} onValueChange={(v) => setTipoServicio(v as TipoServicioProyecto)}>
                                <SelectTrigger id="tipo-servicio">
                                    <SelectValue placeholder="Selecciona un tipo" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="instalacion">Instalación</SelectItem>
                                    <SelectItem value="mantenimiento">Mantenimiento</SelectItem>
                                    <SelectItem value="modernizacion">Modernización</SelectItem>
                                    <SelectItem value="reparacion">Reparación</SelectItem>
                                    <SelectItem value="otro">Otro</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                             <Label>Fecha de Inicio Estimada</Label>
                             <Popover>
                                <PopoverTrigger asChild>
                                <Button
                                    variant={"outline"}
                                    className={cn(
                                    "w-full justify-start text-left font-normal",
                                    !fechaInicio && "text-muted-foreground"
                                    )}
                                >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {fechaInicio ? format(fechaInicio, "PPP") : <span>Elige una fecha</span>}
                                </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0">
                                    <Calendar mode="single" selected={fechaInicio} onSelect={setFechaInicio} initialFocus />
                                </PopoverContent>
                            </Popover>
                        </div>
                        <div className="space-y-2">
                             <Label>Fecha de Fin Estimada</Label>
                             <Popover>
                                <PopoverTrigger asChild>
                                <Button
                                    variant={"outline"}
                                    className={cn(
                                    "w-full justify-start text-left font-normal",
                                    !fechaFin && "text-muted-foreground"
                                    )}
                                >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {fechaFin ? format(fechaFin, "PPP") : <span>Elige una fecha</span>}
                                </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0">
                                    <Calendar mode="single" selected={fechaFin} onSelect={setFechaFin} initialFocus />
                                </PopoverContent>
                            </Popover>
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                    <Button variant="outline" type="button" onClick={() => router.back()}>
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Cancelar
                    </Button>
                    <Button type="submit" disabled={isSubmitting}>
                        <Send className="mr-2 h-4 w-4" />
                        {isSubmitting ? 'Creando...' : 'Crear Proyecto'}
                    </Button>
                </CardFooter>
            </Card>
        </div>
    </form>
  );
}
