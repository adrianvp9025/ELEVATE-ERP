'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Send } from 'lucide-react';
import type { PqrsTipo } from '@/lib/types';


const ticketSchema = z.object({
  tipo: z.enum(['peticion', 'queja', 'reclamo', 'sugerencia'], { required_error: 'Debes seleccionar un tipo de ticket.'}),
  titulo: z.string().min(5, { message: "El título debe tener al menos 5 caracteres." }),
  equipoId: z.string().optional(),
  descripcion: z.string().min(20, { message: "La descripción debe tener al menos 20 caracteres." }),
  archivo: z.any().optional(),
});

type TicketFormValues = z.infer<typeof ticketSchema>;

export function TicketForm() {
    const { toast } = useToast();
    const empresaId = getCurrentEmpresaId();
    const { EQUIPOS } = getCompanyData(empresaId);
    const clientId = 'cliente-1';
    const clientEquipos = EQUIPOS.filter(e => e.clienteId === clientId);

    const form = useForm<TicketFormValues>({
        resolver: zodResolver(ticketSchema),
        defaultValues: {
            titulo: '',
            equipoId: '',
            descripcion: ''
        }
    });

    function onSubmit(data: TicketFormValues) {
        toast({
            title: "Ticket Enviado",
            description: "Hemos recibido tu solicitud. Nuestro equipo se pondrá en contacto pronto.",
        });
        form.reset();
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Crear un Nuevo Ticket de Soporte</CardTitle>
                <CardDescription>Describe tu problema o solicitud y lo atenderemos a la brevedad.</CardDescription>
            </CardHeader>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <CardContent className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <FormField
                                control={form.control}
                                name="tipo"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Tipo de Solicitud</FormLabel>
                                         <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Selecciona un tipo" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="peticion">Petición</SelectItem>
                                                <SelectItem value="queja">Queja</SelectItem>
                                                <SelectItem value="reclamo">Reclamo</SelectItem>
                                                <SelectItem value="sugerencia">Sugerencia</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="equipoId"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Equipo Afectado (Opcional)</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Selecciona un equipo si aplica" />
                                            </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                            {clientEquipos.map(equipo => (
                                                <SelectItem key={equipo.id} value={equipo.id}>
                                                    {equipo.nombre}
                                                </SelectItem>
                                            ))}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <FormField
                            control={form.control}
                            name="titulo"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Título</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Ej: El ascensor de la Torre B no funciona" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="descripcion"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Descripción Detallada</FormLabel>
                                    <FormControl>
                                        <Textarea
                                            rows={5}
                                            placeholder="Por favor, proporciona todos los detalles posibles sobre tu solicitud o problema..."
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="archivo"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Adjuntar Archivo (Opcional)</FormLabel>
                                    <FormControl>
                                        <Input type="file" {...form.register('archivo')} />
                                    </FormControl>
                                     <FormDescription>
                                       Puedes adjuntar una imagen o PDF como evidencia.
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </CardContent>
                    <CardFooter>
                         <Button type="submit" className="ml-auto">
                            <Send className="mr-2 h-4 w-4" />
                            Enviar Ticket
                        </Button>
                    </CardFooter>
                </form>
            </Form>
        </Card>
    )
}
