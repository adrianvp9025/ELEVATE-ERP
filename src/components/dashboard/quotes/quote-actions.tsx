'use client';

import { useState } from 'react';
import type { Cotizacion } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, X, Send, FileSignature, Loader2, Copy, FilePlus2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface QuoteActionsProps {
  quote: Cotizacion;
}

export function QuoteActions({ quote }: QuoteActionsProps) {
  const [rejectionComment, setRejectionComment] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();
  
  // Simulated user role - in a real app, this would come from an auth context
  // 'vendedor', 'cliente', 'super_admin'
  const currentUserRole = 'vendedor'; 

  const handleAction = (actionName: string, successMessage: string, duration = 1500) => {
     if (actionName === 'Rechazar' && !rejectionComment) {
        toast({ variant: 'destructive', title: 'Comentario requerido', description: 'Debes añadir un comentario para rechazar la cotización.' });
        return;
    }
    setIsProcessing(true);
    setTimeout(() => {
        toast({ title: successMessage, description: `La cotización #${quote.id.split('-')[1]} ha sido actualizada.` });
        setIsProcessing(false);
    }, duration);
  };

  const renderSellerActions = () => {
    if (quote.estado === 'borrador') {
        return (
             <Button onClick={() => handleAction('Enviar', 'Cotización Enviada')} disabled={isProcessing} className="w-full">
                {isProcessing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                Enviar a Cliente
            </Button>
        );
    }
     if (quote.estado === 'rechazada') {
        return (
            <div className="space-y-2">
                <Button onClick={() => handleAction('Duplicar', 'Cotización Duplicada')} disabled={isProcessing} className="w-full">
                    {isProcessing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Copy className="mr-2 h-4 w-4" />}
                    Duplicar para Editar
                </Button>
                 <Alert variant="destructive">
                    <X className="h-4 w-4" />
                    <AlertTitle>Cotización Rechazada</AlertTitle>
                    <AlertDescription>
                        El cliente ha rechazado esta cotización. Revisa los comentarios y crea una nueva versión si es necesario.
                    </AlertDescription>
                </Alert>
            </div>
        )
    }
    if (quote.estado === 'aprobada') {
         return (
             <div className="space-y-2">
                <Button onClick={() => handleAction('Convertir', 'Proyecto Creado')} disabled={isProcessing || quote.asociadaAProyecto} className="w-full">
                    {isProcessing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FilePlus2 className="mr-2 h-4 w-4" />}
                    {quote.asociadaAProyecto ? 'Proyecto ya Creado' : 'Convertir en Proyecto'}
                </Button>
                <Alert>
                    <Check className="h-4 w-4" />
                    <AlertTitle>Cotización Aprobada</AlertTitle>
                    <AlertDescription>
                        El cliente ha aceptado esta cotización. Ya puedes iniciar el proyecto.
                    </AlertDescription>
                </Alert>
            </div>
         )
    }

    return <CardDescription>No hay acciones disponibles para ti en este momento.</CardDescription>;
  };

  const renderClientActions = () => {
     if (quote.estado === 'pendiente') {
      return (
        <div className="space-y-4">
            <CardDescription>Revisa la cotización y elige una opción.</CardDescription>
            <div className="space-y-2">
                <Button onClick={() => handleAction('Aprobar', 'Cotización Aprobada')} className="w-full">
                    <Check className="mr-2 h-4 w-4" /> Aprobar Cotización
                </Button>
                 <div className="space-y-2 pt-4">
                    <Label htmlFor="rejection-comment">Comentario (opcional si rechazas)</Label>
                    <Textarea id="rejection-comment" value={rejectionComment} onChange={(e) => setRejectionComment(e.target.value)} placeholder="Explica por qué rechazas la cotización..." />
                    <Button variant="destructive" onClick={() => handleAction('Rechazar', 'Cotización Rechazada')} className="w-full">
                        <X className="mr-2 h-4 w-4" /> Rechazar Cotización
                    </Button>
                </div>
            </div>
        </div>
      );
    }
     return <CardDescription>No hay acciones disponibles para ti en este momento.</CardDescription>;
  }


  return (
    <Card>
      <CardHeader>
        <CardTitle>Acciones</CardTitle>
      </CardHeader>
      <CardContent>
        {/* This logic would be based on the actual logged-in user */}
        {currentUserRole === 'vendedor' && renderSellerActions()}
        {currentUserRole === 'cliente' && renderClientActions()}
        {(currentUserRole === 'super_admin' || currentUserRole === 'admin_regional') && (
            <CardDescription>Puedes supervisar esta cotización. Las acciones son realizadas por vendedores y clientes.</CardDescription>
        )}
      </CardContent>
    </Card>
  );
}
