'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { ArrowLeft, Save } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import type { WarrantyType, WarrantyStatus } from '@/lib/types';


export function WarrantyForm() {
  const router = useRouter();
  const { toast } = useToast();
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fechaInicio, setFechaInicio] = useState<Date | undefined>();
  const [fechaFin, setFechaFin] = useState<Date | undefined>();

  const empresaId = getCurrentEmpresaId();
  const { CLIENTES, EQUIPOS, DOCUMENTOS } = getCompanyData(empresaId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    setIsSubmitting(true);
    setTimeout(() => {
        toast({
            title: 'Garantía Creada',
            description: 'La nueva garantía ha sido registrada exitosamente.',
        });
        router.push('/dashboard/warranties');
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit}>
        <Card>
            <CardHeader>
                <CardTitle>Información de la Garantía</CardTitle>
                <CardDescription>Completa los detalles para registrar una nueva garantía en el sistema.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="nombre">Nombre o Descripción</Label>
                    <Input id="nombre" placeholder="Ej: Garantía de Instalación Ascensor Torre A" required />
                </div>
                 <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="cliente">Cliente Asociado</Label>
                        <Select required>
                            <SelectTrigger id="cliente"><SelectValue placeholder="Selecciona un cliente" /></SelectTrigger>
                            <SelectContent>{CLIENTES.map(c => (<SelectItem key={c.id} value={c.id}>{c.nombre}</SelectItem>))}</SelectContent>
                        </Select>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="equipo">Equipo Cubierto</Label>
                        <Select required>
                            <SelectTrigger id="equipo"><SelectValue placeholder="Selecciona un equipo" /></SelectTrigger>
                            <SelectContent>{EQUIPOS.map(e => (<SelectItem key={e.id} value={e.id}>{e.nombre}</SelectItem>))}</SelectContent>
                        </Select>
                    </div>
                 </div>
                 <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label>Fecha de Inicio</Label>
                        <Popover>
                            <PopoverTrigger asChild><Button variant={"outline"} className={cn("w-full justify-start text-left font-normal", !fechaInicio && "text-muted-foreground")}><CalendarIcon className="mr-2 h-4 w-4" />{fechaInicio ? format(fechaInicio, "PPP") : <span>Elige una fecha</span>}</Button></PopoverTrigger>
                            <PopoverContent className="w-auto p-0"><Calendar mode="single" selected={fechaInicio} onSelect={setFechaInicio} initialFocus /></PopoverContent>
                        </Popover>
                    </div>
                    <div className="space-y-2">
                        <Label>Fecha de Vencimiento</Label>
                        <Popover>
                            <PopoverTrigger asChild><Button variant={"outline"} className={cn("w-full justify-start text-left font-normal", !fechaFin && "text-muted-foreground")}><CalendarIcon className="mr-2 h-4 w-4" />{fechaFin ? format(fechaFin, "PPP") : <span>Elige una fecha</span>}</Button></PopoverTrigger>
                            <PopoverContent className="w-auto p-0"><Calendar mode="single" selected={fechaFin} onSelect={setFechaFin} initialFocus /></PopoverContent>
                        </Popover>
                    </div>
                 </div>
                <div className="space-y-2">
                    <Label htmlFor="cobertura">Detalles de la Cobertura</Label>
                    <Textarea id="cobertura" rows={4} placeholder="Describe qué cubre esta garantía (ej: repuestos, mano de obra, visitas técnicas)..." />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="documento">Documento de Garantía (Opcional)</Label>
                     <Select>
                        <SelectTrigger id="documento"><SelectValue placeholder="Selecciona un documento firmado" /></SelectTrigger>
                        <SelectContent>{DOCUMENTOS.map(d => (<SelectItem key={d.id} value={d.id}>{d.nombre}</SelectItem>))}</SelectContent>
                    </Select>
                </div>
            </CardContent>
            <CardFooter className="flex justify-between">
                <Button variant="outline" type="button" onClick={() => router.back()}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Cancelar
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                    <Save className="mr-2 h-4 w-4" />
                    {isSubmitting ? 'Guardando...' : 'Guardar Garantía'}
                </Button>
            </CardFooter>
        </Card>
    </form>
  );
}
