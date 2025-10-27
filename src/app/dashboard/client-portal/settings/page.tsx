import { SettingsForm } from '@/components/dashboard/client-portal/settings-form';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export default function ClientSettingsPage() {
    return (
        <div className="space-y-6 max-w-4xl">
            <div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Configuración de la Cuenta</h1>
                <p className="text-muted-foreground">Gestiona tus datos de contacto y preferencias de notificación.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Preferencias</CardTitle>
                    <CardDescription>Personaliza tu experiencia en el portal.</CardDescription>
                </CardHeader>
                <CardContent>
                    <SettingsForm />
                </CardContent>
            </Card>
        </div>
    );
}
