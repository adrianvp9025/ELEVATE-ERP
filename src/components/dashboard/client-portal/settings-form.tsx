'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';


const settingsSchema = z.object({
  contactoPrincipal: z.string().min(2, { message: "El nombre es requerido." }),
  correoContacto: z.string().email({ message: "Correo electrónico inválido." }),
  idiomaPreferido: z.enum(['es', 'en']),
  alertasPorCorreo: z.boolean(),
  modoOscuro: z.boolean()
});

type SettingsFormValues = z.infer<typeof settingsSchema>;

export function SettingsForm() {
    const { toast } = useToast();
    const empresaId = getCurrentEmpresaId();
    const { CLIENTES } = getCompanyData(empresaId);
    // En una app real, los datos del cliente vendrían de la sesión.
    const cliente = CLIENTES.find(c => c.id === 'cliente-1');

    const form = useForm<SettingsFormValues>({
        resolver: zodResolver(settingsSchema),
        defaultValues: {
            contactoPrincipal: cliente?.contactoPrincipal || '',
            correoContacto: 'elena.gomez@constructora.com', // simular correo del usuario
            idiomaPreferido: cliente?.configCliente?.idiomaPreferido || 'es',
            alertasPorCorreo: cliente?.configCliente?.alertasPorCorreo || true,
            modoOscuro: cliente?.configCliente?.modoOscuro || false
        }
    });

    function onSubmit(data: SettingsFormValues) {
        toast({
            title: "Configuración Guardada",
            description: "Tus preferencias han sido actualizadas.",
        });
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                    <FormField
                        control={form.control}
                        name="contactoPrincipal"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Nombre del Contacto Principal</FormLabel>
                                <FormControl>
                                    <Input placeholder="Ej: Elena Gómez" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="correoContacto"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Correo del Contacto</FormLabel>
                                <FormControl>
                                    <Input type="email" placeholder="contacto@empresa.com" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
                <FormField
                    control={form.control}
                    name="idiomaPreferido"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Idioma</FormLabel>
                             <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Selecciona un idioma" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="es">Español</SelectItem>
                                    <SelectItem value="en">Inglés</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormDescription>
                                El idioma en que verás el portal.
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="alertasPorCorreo"
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                            <div className="space-y-0.5">
                                <FormLabel className="text-base">Alertas por Correo</FormLabel>
                                <FormDescription>Recibir notificaciones importantes en tu correo electrónico.</FormDescription>
                            </div>
                            <FormControl>
                                <Switch checked={field.value} onCheckedChange={field.onChange} />
                            </FormControl>
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="modoOscuro"
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                            <div className="space-y-0.5">
                                <FormLabel className="text-base">Modo Oscuro</FormLabel>
                                <FormDescription>Activar el tema oscuro para el portal.</FormDescription>
                            </div>
                             <FormControl>
                                <Switch checked={field.value} onCheckedChange={field.onChange} />
                            </FormControl>
                        </FormItem>
                    )}
                />
                <Button type="submit">Guardar Cambios</Button>
            </form>
        </Form>
    )
}
