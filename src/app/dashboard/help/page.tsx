import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export default function HelpPage() {
    return (
        <div className="space-y-6 max-w-4xl">
            <div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Ayuda y Soporte</h1>
                <p className="text-muted-foreground">Encuentra respuestas a tus preguntas.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Próximamente</CardTitle>
                    <CardDescription>Esta sección está en desarrollo.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Aquí encontrarás la documentación y el centro de ayuda.</p>
                </CardContent>
            </Card>
        </div>
    );
}
