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

export function InstallationForm() {
  const router = useRouter();
  const { toast } = useToast();
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const empresaId = getCurrentEmpresaId();
  const { CLIENTES, USUARIOS, PROYECTOS, EQUIPOS } = DB_DATA[empresaId];
  const responsables = USUARIOS.filter(u => u.rol === 'admin_regional' || u.rol === 'super_admin');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    setIsSubmitting(true);
    setTimeout(() => {
        toast({
            title: 'Orden Creada',
            description: 'La nueva orden de instalación ha sido creada.',
        });
        router.push('/dashboard/installations');
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit}>
        <Card>
            <CardHeader>
                <CardTitle>Información de la Orden de Instalación</CardTitle>
                <CardDescription>Completa los detalles para crear una nueva orden.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="nombre">Nombre de la Orden</Label>
                    <Input id="nombre" placeholder="Ej: Instalación Ascensor Edificio Central" required />
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <Label htmlFor="cliente">Cliente</Label>
                        <Select required>
                            <SelectTrigger id="cliente"><SelectValue placeholder="Selecciona un cliente" /></SelectTrigger>
                            <SelectContent>{CLIENTES.map(c => (<SelectItem key={c.id} value={c.id}>{c.nombre}</SelectItem>))}</SelectContent>
                        </Select>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="equipo">Equipo a Instalar</Label>
                        <Select required>
                            <SelectTrigger id="equipo"><SelectValue placeholder="Selecciona un equipo" /></SelectTrigger>
                            <SelectContent>{EQUIPOS.map(e => (<SelectItem key={e.id} value={e.id}>{e.nombre}</SelectItem>))}</SelectContent>
                        </Select>
                    </div>
                </div>
                 <div className="grid md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <Label htmlFor="proyecto">Proyecto Asociado (Opcional)</Label>
                        <Select>
                            <SelectTrigger id="proyecto"><SelectValue placeholder="Selecciona un proyecto" /></SelectTrigger>
                            <SelectContent>{PROYECTOS.map(p => (<SelectItem key={p.id} value={p.id}>{p.nombre}</SelectItem>))}</SelectContent>
                        </Select>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="responsable">Responsable (Coordinador)</Label>
                        <Select required>
                            <SelectTrigger id="responsable"><SelectValue placeholder="Selecciona un responsable" /></SelectTrigger>
                            <SelectContent>{responsables.map(r => (<SelectItem key={r.id} value={r.id}>{r.nombre}</SelectItem>))}</SelectContent>
                        </Select>
                    </div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="notas">Notas Internas</Label>
                    <Textarea id="notas" rows={3} placeholder="Instrucciones especiales, comentarios, etc." />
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
