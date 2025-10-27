'use client';
import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { INTELLIGENT_MODULES, INTELLIGENT_SETTINGS_DATA } from '@/lib/data';
import type { IntelligentSettings, IntelligentModuleName } from '@/lib/types';
import { IntelligentModeSelector } from './intelligent-mode-selector';
import { useToast } from '@/hooks/use-toast';
import { Save } from 'lucide-react';
import { format } from 'date-fns';

export function IntelligentModeDashboard() {
    const [settings, setSettings] = useState<IntelligentSettings>(INTELLIGENT_SETTINGS_DATA);
    const [lastModified, setLastModified] = useState(new Date()); // Simulating last modified date
    const { toast } = useToast();

    const handleModeChange = (moduleId: IntelligentModuleName, newMode: IntelligentSettings[IntelligentModuleName]) => {
        setSettings(prev => ({
            ...prev,
            [moduleId]: newMode,
        }));
    };

    const handleSaveChanges = () => {
        // Here you would save the settings to your backend/database
        toast({
            title: "Configuración Guardada",
            description: "Los modos de inteligencia han sido actualizados.",
        });
        setLastModified(new Date());
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Modos de Operación por Módulo</CardTitle>
                <CardDescription>Selecciona cómo interactuará la IA en cada área del sistema. Los cambios se aplicarán a toda la empresa.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {INTELLIGENT_MODULES.map(module => (
                    <Card key={module.id} className="bg-muted/30">
                        <CardHeader className="pb-4">
                            <CardTitle className="text-lg">{module.label}</CardTitle>
                            <CardDescription>{module.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                           <IntelligentModeSelector 
                             currentMode={settings[module.id]}
                             onModeChange={(newMode) => handleModeChange(module.id, newMode)}
                           />
                        </CardContent>
                        <CardFooter className="text-xs text-muted-foreground">
                            Última modificación: {format(lastModified, 'dd/MM/yyyy')}
                        </CardFooter>
                    </Card>
                ))}
            </CardContent>
            <CardFooter className="border-t pt-6">
                 <Button onClick={handleSaveChanges} className="ml-auto">
                    <Save className="mr-2 h-4 w-4" />
                    Guardar Cambios
                </Button>
            </CardFooter>
        </Card>
    );
}
