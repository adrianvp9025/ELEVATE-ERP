'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { ArrowLeft, Save } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import type { ContractType } from '@/lib/types';


export function ContractForm() {
  const router = useRouter();
  const { toast } = useToast();
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fechaInicio, setFechaInicio] = useState<Date | undefined>();
  const [fechaFin, setFechaFin] = useState<Date | undefined>();

  const empresaId = getCurrentEmpresaId();
  const { CLIENTES, DOCUMENTOS } = getCompanyData(empresaId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    setIsSubmitting(true);
    setTimeout(() => {
        toast({
            title: 'Contrato Creado',
            description: 'El nuevo contrato ha sido guardado exitosamente como borrador.',
        });
        router.push('/dashboard/contracts');
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit}>
        <Card>
            <CardHeader>
                <CardTitle>Información del Contrato</CardTitle>
                <CardDescription>Completa los detalles para crear un nuevo contrato.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-2">
                <div className="md:col-span-2 space-y-2">
                    <Label htmlFor="nombre">Nombre o Descripción del Contrato</Label>
                    <Input id="nombre" placeholder="Ej: Contrato de Mantenimiento Anual 2025" required />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="cliente">Cliente</Label>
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
                    <Label htmlFor="tipo">Tipo de Contrato</Label>
                    <Select required>
                        <SelectTrigger id="tipo">
                            <SelectValue placeholder="Selecciona un tipo" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="mantenimiento_preventivo">Mantenimiento Preventivo</SelectItem>
                            <SelectItem value="mantenimiento_correctivo">Mantenimiento Correctivo</SelectItem>
                            <SelectItem value="instalacion">Instalación</SelectItem>
                            <SelectItem value="licencia_software">Licencia de Software</SelectItem>
                            <SelectItem value="garantia">Garantía</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div className="space-y-2">
                    <Label>Fecha de Inicio</Label>
                     <Popover>
                        <PopoverTrigger asChild>
                        <Button
                            variant={"outline"}
                            className={cn("w-full justify-start text-left font-normal", !fechaInicio && "text-muted-foreground")}
                        >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {fechaInicio ? format(fechaInicio, "PPP") : <span>Elige una fecha</span>}
                        </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0"><Calendar mode="single" selected={fechaInicio} onSelect={setFechaInicio} initialFocus /></PopoverContent>
                    </Popover>
                </div>
                 <div className="space-y-2">
                    <Label>Fecha de Vencimiento</Label>
                     <Popover>
                        <PopoverTrigger asChild>
                        <Button
                            variant={"outline"}
                            className={cn("w-full justify-start text-left font-normal", !fechaFin && "text-muted-foreground")}
                        >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {fechaFin ? format(fechaFin, "PPP") : <span>Elige una fecha</span>}
                        </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0"><Calendar mode="single" selected={fechaFin} onSelect={setFechaFin} initialFocus /></PopoverContent>
                    </Popover>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="valor">Valor Mensual (COP)</Label>
                    <Input id="valor" type="number" defaultValue="0" min="0" placeholder="Si aplica" />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="documento">Documento Asociado</Label>
                    <Select required>
                        <SelectTrigger id="documento">
                            <SelectValue placeholder="Selecciona el documento a firmar" />
                        </SelectTrigger>
                        <SelectContent>
                            {DOCUMENTOS.map(doc => (
                                <SelectItem key={doc.id} value={doc.id}>{doc.nombre}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex items-center space-x-2">
                    <Switch id="auto-renovacion" />
                    <Label htmlFor="auto-renovacion">Renovación Automática</Label>
                </div>
            </CardContent>
            <CardFooter className="flex justify-between">
                <Button variant="outline" type="button" onClick={() => router.back()}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Cancelar
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                    <Save className="mr-2 h-4 w-4" />
                    {isSubmitting ? 'Guardando...' : 'Guardar Contrato'}
                </Button>
            </CardFooter>
        </Card>
    </form>
  );
}
