'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { PROYECTOS, CLIENTES } from '@/lib/data';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Send } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';


const entrySchema = z.object({
  type: z.enum(['ingreso', 'costo']),
  description: z.string().min(5, { message: 'La descripción es requerida.' }),
  amount: z.coerce.number().positive({ message: 'El monto debe ser positivo.' }),
  category: z.string().min(1, { message: 'La categoría es requerida.' }),
  relatedProjectId: z.string().optional(),
  relatedClientId: z.string().optional(),
});

type EntryFormValues = z.infer<typeof entrySchema>;

export function CostEntryForm() {
    const { toast } = useToast();
    const form = useForm<EntryFormValues>({
        resolver: zodResolver(entrySchema),
        defaultValues: {
            type: 'costo',
            description: '',
            amount: 0,
        }
    });
    
    const transactionType = form.watch('type');

    function onSubmit(data: EntryFormValues) {
        toast({
            title: "Movimiento Registrado",
            description: `Se ha registrado un ${data.type} de ${formatCurrency(data.amount)}.`,
        });
        form.reset();
    }

    return (
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle>Registrar Movimiento Financiero</CardTitle>
                <CardDescription>Añade un nuevo ingreso o costo a los registros de la empresa.</CardDescription>
            </CardHeader>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <CardContent className="space-y-6">
                        <FormField
                            control={form.control}
                            name="type"
                            render={({ field }) => (
                                <FormItem className="space-y-3">
                                <FormLabel>Tipo de Movimiento</FormLabel>
                                <FormControl>
                                    <RadioGroup
                                    onValueChange={field.onChange}
                                    defaultValue={field.value}
                                    className="flex space-x-4"
                                    >
                                    <FormItem className="flex items-center space-x-2">
                                        <FormControl><RadioGroupItem value="costo" /></FormControl>
                                        <FormLabel className="font-normal">Costo</FormLabel>
                                    </FormItem>
                                    <FormItem className="flex items-center space-x-2">
                                        <FormControl><RadioGroupItem value="ingreso" /></FormControl>
                                        <FormLabel className="font-normal">Ingreso</FormLabel>
                                    </FormItem>
                                    </RadioGroup>
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="grid md:grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="amount"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Monto (COP)</FormLabel>
                                        <FormControl><Input type="number" placeholder="50000" {...field} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="category"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Categoría</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl><SelectTrigger><SelectValue placeholder="Selecciona una categoría..." /></SelectTrigger></FormControl>
                                            <SelectContent>
                                                {transactionType === 'costo' ? (
                                                    <>
                                                        <SelectItem value="materiales">Materiales</SelectItem>
                                                        <SelectItem value="mano_de_obra">Mano de Obra</SelectItem>
                                                        <SelectItem value="transporte">Transporte</SelectItem>
                                                        <SelectItem value="viaticos">Viáticos</SelectItem>
                                                    </>
                                                ) : (
                                                    <>
                                                        <SelectItem value="facturacion_proyecto">Facturación de Proyecto</SelectItem>
                                                        <SelectItem value="facturacion_servicio">Facturación de Servicio</SelectItem>
                                                    </>
                                                )}
                                                 <SelectItem value="otros">Otros</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                         <FormField
                            control={form.control}
                            name="description"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Descripción</FormLabel>
                                    <FormControl><Input placeholder="Ej: Compra de rodamientos para tarea X" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <div className="grid md:grid-cols-2 gap-4">
                             <FormField
                                control={form.control}
                                name="relatedClientId"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Cliente Asociado (Opcional)</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl><SelectTrigger><SelectValue placeholder="Selecciona un cliente" /></SelectTrigger></FormControl>
                                            <SelectContent>
                                                {CLIENTES.map(c => <SelectItem key={c.id} value={c.id}>{c.nombre}</SelectItem>)}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name="relatedProjectId"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Proyecto Asociado (Opcional)</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl><SelectTrigger><SelectValue placeholder="Selecciona un proyecto" /></SelectTrigger></FormControl>
                                            <SelectContent>
                                                {PROYECTOS.map(p => <SelectItem key={p.id} value={p.id}>{p.nombre}</SelectItem>)}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                         </div>
                    </CardContent>
                    <CardFooter>
                        <Button type="submit" className="ml-auto"><Send className="mr-2 h-4 w-4"/> Registrar</Button>
                    </CardFooter>
                </form>
            </Form>
        </Card>
    )
}
