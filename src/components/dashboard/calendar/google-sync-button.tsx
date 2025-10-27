'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Calendar, CheckCircle, XCircle, Loader2 } from 'lucide-react';

export function GoogleSyncButton() {
    const { toast } = useToast();
    const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'synced'>('idle');

    const handleSync = () => {
        setSyncStatus('syncing');
        toast({
            title: 'Iniciando Sincronización',
            description: 'Conectando con Google Calendar... (Simulación)',
        });
        setTimeout(() => {
            setSyncStatus('synced');
            toast({
                title: 'Sincronización Completada',
                description: 'Tus eventos del ERP están ahora en Google Calendar.',
            });
        }, 2000);
    };

    const handleDisconnect = () => {
        setSyncStatus('idle');
         toast({
            title: 'Desconectado',
            description: 'Se ha detenido la sincronización con Google Calendar.',
            variant: 'destructive'
        });
    }

    if (syncStatus === 'synced') {
        return (
            <Button variant="outline" size="sm" onClick={handleDisconnect} className="text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700">
                <XCircle className="mr-2 h-4 w-4" />
                Desconectar Google
            </Button>
        );
    }
    
    return (
        <Button variant="outline" size="sm" onClick={handleSync} disabled={syncStatus === 'syncing'}>
            {syncStatus === 'syncing' ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
                <Calendar className="mr-2 h-4 w-4" />
            )}
            Sincronizar con Google
        </Button>
    )
}