'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CLIENTES, ZONAS_DE_TRABAJO } from '@/lib/data';
import { ArrowLeft, Save } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import type { EquipoEstado } from '@/lib/types';


export function EquipmentForm() {
  const router = useRouter();
  const { toast } = useToast();
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fechaInstalacion, setFechaInstalacion] = useState<Date | undefined>();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    setIsSubmitting(true);
    setTimeout(() => {
        toast({
            title: 'Equipo Registrado',
            description: 'El nuevo equipo ha sido guardado exitosamente.',
        });
        router.push('/dashboard/equipment');
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit}>
        <Card>
            <CardHeader>
                <CardTitle>Información del Equipo</CardTitle>
                <CardDescription>Completa los detalles para registrar un nuevo equipo en el sistema.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                    <Label htmlFor="nombre">Nombre o Identificador del Equipo</Label>
                    <Input id="nombre" placeholder="Ej: Ascensor Torre A" required />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="cliente">Cliente Asociado</Label>
                    <Select required>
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
                    <Label htmlFor="tipo">Tipo de Equipo</Label>
                    <Select required>
                        <SelectTrigger id="tipo">
                            <SelectValue placeholder="Selecciona un tipo" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="ascensor">Ascensor</SelectItem>
                            <SelectItem value="escalera_mecanica">Escalera Mecánica</SelectItem>
                            <SelectItem value="rampa">Rampa</SelectItem>
                            <SelectItem value="montacargas">Montacargas</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="estado">Estado Actual</Label>
                    <Select required>
                        <SelectTrigger id="estado">
                            <SelectValue placeholder="Selecciona un estado" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="instalado">Instalado</SelectItem>
                            <SelectItem value="en_mantenimiento">En Mantenimiento</SelectItem>
                            <SelectItem value="fuera_de_servicio">Fuera de Servicio</SelectItem>
                            <SelectItem value="planificado">Planificado</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="marca">Marca</Label>
                    <Input id="marca" placeholder="Ej: Otis" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="modelo">Modelo</Label>
                    <Input id="modelo" placeholder="Ej: Gen2" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="serie">Número de Serie</Label>
                    <Input id="serie" placeholder="Ej: SN-A0123" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="ubicacion">Ubicación Física</Label>
                    <Input id="ubicacion" placeholder="Ej: Torre A, Lobby" />
                </div>
                 <div className="space-y-2">
                    <Label>Fecha de Instalación</Label>
                     <Popover>
                        <PopoverTrigger asChild>
                        <Button
                            variant={"outline"}
                            className={cn(
                            "w-full justify-start text-left font-normal",
                            !fechaInstalacion && "text-muted-foreground"
                            )}
                        >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {fechaInstalacion ? format(fechaInstalacion, "PPP") : <span>Elige una fecha</span>}
                        </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                            <Calendar mode="single" selected={fechaInstalacion} onSelect={setFechaInstalacion} initialFocus />
                        </PopoverContent>
                    </Popover>
                </div>
            </CardContent>
            <CardFooter className="flex justify-between">
                <Button variant="outline" type="button" onClick={() => router.back()}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Cancelar
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                    <Save className="mr-2 h-4 w-4" />
                    {isSubmitting ? 'Guardando...' : 'Guardar Equipo'}
                </Button>
            </CardFooter>
        </Card>
    </form>
  );
}
