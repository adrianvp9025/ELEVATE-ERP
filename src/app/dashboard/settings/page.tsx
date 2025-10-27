import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export default function SettingsPage() {
    return (
        <div className="space-y-6 max-w-4xl">
            <div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Configuración General</h1>
                <p className="text-muted-foreground">Gestiona la configuración de la empresa y del sistema.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Próximamente</CardTitle>
                    <CardDescription>Esta sección está en desarrollo.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Aquí podrás configurar los ajustes generales de la aplicación.</p>
                </CardContent>
            </Card>
        </div>
    );
}
