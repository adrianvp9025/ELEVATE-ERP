'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { ZONAS_DE_TRABAJO } from '@/lib/data';
import { ArrowLeft, Save } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { InventarioCategoria, InventarioEstado } from '@/lib/types';


export function InventoryForm() {
  const router = useRouter();
  const { toast } = useToast();
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    setIsSubmitting(true);
    setTimeout(() => {
        toast({
            title: 'Ítem Creado',
            description: 'El nuevo ítem ha sido agregado al inventario.',
        });
        router.push('/dashboard/inventory');
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit}>
        <Card>
            <CardHeader>
                <CardTitle>Información del Ítem</CardTitle>
                <CardDescription>Completa los detalles para registrar un nuevo ítem en el inventario.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                    <Label htmlFor="nombre">Nombre del Ítem</Label>
                    <Input id="nombre" placeholder="Ej: Rodamiento 6204" required />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="codigo">Código / SKU</Label>
                    <Input id="codigo" placeholder="Ej: REP-00123" required />
                </div>
                 <div className="md:col-span-2 space-y-2">
                    <Label htmlFor="descripcion">Descripción</Label>
                    <Textarea id="descripcion" placeholder="Detalles técnicos, proveedor, etc." />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="categoria">Categoría</Label>
                    <Select required>
                        <SelectTrigger id="categoria">
                            <SelectValue placeholder="Selecciona una categoría" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="repuesto">Repuesto</SelectItem>
                            <SelectItem value="herramienta">Herramienta</SelectItem>
                            <SelectItem value="consumible">Consumible</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="ubicacion">Almacén / Zona</Label>
                    <Select required>
                        <SelectTrigger id="ubicacion">
                            <SelectValue placeholder="Selecciona una ubicación" />
                        </SelectTrigger>
                        <SelectContent>
                            {ZONAS_DE_TRABAJO.map(zona => (
                                <SelectItem key={zona.id} value={zona.id}>
                                    {zona.nombreZona}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="stock">Cantidad Inicial</Label>
                    <Input id="stock" type="number" defaultValue="0" min="0" required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="stockMinimo">Stock Mínimo</Label>
                    <Input id="stockMinimo" type="number" defaultValue="0" min="0" required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="costo">Costo Unitario (COP)</Label>
                    <Input id="costo" type="number" defaultValue="0" min="0" />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="estado">Estado</Label>
                    <Select defaultValue="activo" required>
                        <SelectTrigger id="estado">
                            <SelectValue placeholder="Selecciona un estado" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="activo">Activo</SelectItem>
                            <SelectItem value="fuera_de_uso">Fuera de Uso</SelectItem>
                            <SelectItem value="dado_de_baja">Dado de Baja</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="md:col-span-2 space-y-2">
                    <Label htmlFor="imagen">Imagen del Ítem</Label>
                    <Input id="imagen" type="file" />
                </div>
            </CardContent>
            <CardFooter className="flex justify-between">
                <Button variant="outline" type="button" onClick={() => router.back()}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Cancelar
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                    <Save className="mr-2 h-4 w-4" />
                    {isSubmitting ? 'Guardando...' : 'Guardar Ítem'}
                </Button>
            </CardFooter>
        </Card>
    </form>
  );
}
