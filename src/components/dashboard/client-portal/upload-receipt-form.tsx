'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Send } from 'lucide-react';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { formatCurrency } from '@/lib/utils';


const uploadSchema = z.object({
  facturaId: z.string({ required_error: "Debes seleccionar una factura." }),
  comprobante: z.any().refine(files => files?.length > 0, "El archivo es requerido."), // Simplified for demo
  notas: z.string().optional(),
});

type UploadFormValues = z.infer<typeof uploadSchema>;

export function UploadReceiptForm() {
    const { toast } = useToast();
    const empresaId = getCurrentEmpresaId();
    const { PAGOS } = getCompanyData(empresaId);
    const clientId = 'cliente-1';
    const pendingInvoices = PAGOS.filter(p => p.clienteId === clientId && (p.estado === 'pendiente' || p.estado === 'vencido'));

    const form = useForm<UploadFormValues>({
        resolver: zodResolver(uploadSchema),
        defaultValues: {
            notas: ''
        }
    });

    function onSubmit(data: UploadFormValues) {
        toast({
            title: "Comprobante Enviado",
            description: "Hemos recibido tu comprobante. Será verificado por nuestro equipo administrativo a la brevedad.",
        });
        form.reset();
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Subir Comprobante de Pago Manual</CardTitle>
                <CardDescription>Si realizaste un pago por transferencia u otro medio, puedes subir aquí el comprobante para que lo validemos.</CardDescription>
            </CardHeader>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <CardContent className="space-y-6">
                        <FormField
                            control={form.control}
                            name="facturaId"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Factura Relacionada</FormLabel>
                                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Selecciona la factura que pagaste" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {pendingInvoices.map(invoice => (
                                                <SelectItem key={invoice.id} value={invoice.id}>
                                                    {invoice.facturaId} - {invoice.descripcion} ({formatCurrency(invoice.valor, invoice.moneda)})
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="comprobante"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Archivo del Comprobante (PDF, JPG, PNG)</FormLabel>
                                    <FormControl>
                                        <Input type="file" {...form.register('comprobante')} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="notas"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Notas Adicionales (Opcional)</FormLabel>
                                    <FormControl>
                                        <Textarea
                                            placeholder="Ej: Pago realizado desde la cuenta de la empresa XXX."
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </CardContent>
                    <CardFooter>
                         <Button type="submit" className="ml-auto">
                            <Send className="mr-2 h-4 w-4" />
                            Enviar para Verificación
                        </Button>
                    </CardFooter>
                </form>
            </Form>
        </Card>
    )
}
