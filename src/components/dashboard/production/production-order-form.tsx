'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getCurrentEmpresaId } from '@/lib/auth';
import { DB_DATA } from '@/lib/data';
import { ArrowLeft, Save } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import type { OrdenProduccion } from '@/lib/types';


export function ProductionOrderForm() {
  const router = useRouter();
  const { toast } = useToast();
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fechaInicio, setFechaInicio] = useState<Date | undefined>();
  const [fechaEntrega, setFechaEntrega] = useState<Date | undefined>();
  
  const empresaId = getCurrentEmpresaId();
  const { CLIENTES, USUARIOS, PROYECTOS } = DB_DATA[empresaId];
  const responsables = USUARIOS.filter(u => u.rol === 'admin_regional' || u.rol === 'super_admin');


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    setIsSubmitting(true);
    setTimeout(() => {
        toast({
            title: 'Orden Creada',
            description: 'La nueva orden de producción ha sido creada y planificada.',
        });
        router.push('/dashboard/production');
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit}>
        <Card>
            <CardHeader>
                <CardTitle>Información de la Orden</CardTitle>
                <CardDescription>Completa los detalles para crear una nueva orden de producción.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="nombreProducto">Nombre del Producto/Componente a Fabricar</Label>
                    <Input id="nombreProducto" placeholder="Ej: Cabina de ascensor modelo X" required />
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <Label htmlFor="cliente">Cliente (Opcional)</Label>
                        <Select>
                            <SelectTrigger id="cliente"><SelectValue placeholder="Selecciona un cliente" /></SelectTrigger>
                            <SelectContent>{CLIENTES.map(c => (<SelectItem key={c.id} value={c.id}>{c.nombre}</SelectItem>))}</SelectContent>
                        </Select>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="proyecto">Proyecto Asociado (Opcional)</Label>
                        <Select>
                             <SelectTrigger id="proyecto"><SelectValue placeholder="Selecciona un proyecto" /></SelectTrigger>
                             <SelectContent>{PROYECTOS.map(p => (<SelectItem key={p.id} value={p.id}>{p.nombre}</SelectItem>))}</SelectContent>
                        </Select>
                    </div>
                </div>
                 <div className="grid md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <Label htmlFor="cantidad">Cantidad a Producir</Label>
                        <Input id="cantidad" type="number" min="1" defaultValue="1" required />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="responsable">Responsable de Producción</Label>
                        <Select required>
                            <SelectTrigger id="responsable"><SelectValue placeholder="Selecciona un responsable" /></SelectTrigger>
                            <SelectContent>{responsables.map(r => (<SelectItem key={r.id} value={r.id}>{r.nombre}</SelectItem>))}</SelectContent>
                        </Select>
                    </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label>Fecha de Inicio Estimada</Label>
                        <Popover>
                            <PopoverTrigger asChild><Button variant={"outline"} className={cn("w-full justify-start text-left font-normal", !fechaInicio && "text-muted-foreground")}><CalendarIcon className="mr-2 h-4 w-4" />{fechaInicio ? format(fechaInicio, "PPP") : <span>Elige una fecha</span>}</Button></PopoverTrigger>
                            <PopoverContent className="w-auto p-0"><Calendar mode="single" selected={fechaInicio} onSelect={setFechaInicio} initialFocus /></PopoverContent>
                        </Popover>
                    </div>
                    <div className="space-y-2">
                        <Label>Fecha de Entrega Estimada</Label>
                        <Popover>
                            <PopoverTrigger asChild><Button variant={"outline"} className={cn("w-full justify-start text-left font-normal", !fechaEntrega && "text-muted-foreground")}><CalendarIcon className="mr-2 h-4 w-4" />{fechaEntrega ? format(fechaEntrega, "PPP") : <span>Elige una fecha</span>}</Button></PopoverTrigger>
                            <PopoverContent className="w-auto p-0"><Calendar mode="single" selected={fechaEntrega} onSelect={setFechaEntrega} initialFocus /></PopoverContent>
                        </Popover>
                    </div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="notas">Notas Adicionales</Label>
                    <Textarea id="notas" rows={3} placeholder="Especificaciones técnicas, comentarios, etc." />
                </div>
            </CardContent>
            <CardFooter className="flex justify-between">
                <Button variant="outline" type="button" onClick={() => router.back()}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Cancelar
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                    <Save className="mr-2 h-4 w-4" />
                    {isSubmitting ? 'Guardando...' : 'Guardar Orden'}
                </Button>
            </CardFooter>
        </Card>
    </form>
  );
}
