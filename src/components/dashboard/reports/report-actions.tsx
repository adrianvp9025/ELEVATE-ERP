'use client';

import { useState } from 'react';
import type { ReporteTecnico } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, X, Send, FileSignature, Loader2 } from 'lucide-react';
import { SignaturePad } from './signature-pad';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface ReportActionsProps {
  report: ReporteTecnico;
}

export function ReportActions({ report }: ReportActionsProps) {
  const [showSignaturePad, setShowSignaturePad] = useState(false);
  const [showRejectionForm, setShowRejectionForm] = useState(false);
  const [rejectionComment, setRejectionComment] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();
  
  // Simulated user role - in a real app, this would come from an auth context
  const currentUserRole = 'admin_regional'; 

  const handleApprove = () => {
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
        toast({ title: 'Reporte Aprobado', description: 'El reporte ha sido firmado y aprobado.' });
        // In a real app, you would update the report state here
        setIsProcessing(false);
        setShowSignaturePad(false);
    }, 2000);
  };

  const handleReject = () => {
     if (!rejectionComment) {
        toast({ variant: 'destructive', title: 'Comentario requerido', description: 'Debes añadir un comentario para rechazar el reporte.' });
        return;
    }
    setIsProcessing(true);
    setTimeout(() => {
        toast({ variant: 'destructive', title: 'Reporte Rechazado', description: 'El reporte ha sido devuelto al técnico con tus comentarios.' });
        setIsProcessing(false);
        setShowRejectionForm(false);
    }, 1500);
  };

  const handleSendToClient = () => {
    setIsProcessing(true);
    setTimeout(() => {
        toast({ title: 'Enviado al Cliente', description: 'El reporte ha sido enviado al portal del cliente.' });
        setIsProcessing(false);
    }, 1500);
  };

  const renderSupervisorActions = () => {
    if (report.estado === 'en_revision') {
      return (
        <div className="space-y-4">
            <CardDescription>Este reporte está esperando tu revisión y firma.</CardDescription>
            {!showSignaturePad && !showRejectionForm && (
                <div className="flex gap-2">
                    <Button onClick={() => setShowSignaturePad(true)} className="w-full">
                        <Check className="mr-2 h-4 w-4" /> Aprobar y Firmar
                    </Button>
                    <Button variant="destructive" onClick={() => setShowRejectionForm(true)} className="w-full">
                        <X className="mr-2 h-4 w-4" /> Rechazar
                    </Button>
                </div>
            )}
            
            {showSignaturePad && (
                <div className="space-y-4">
                    <SignaturePad onSign={handleApprove} />
                    <Button variant="outline" size="sm" onClick={() => setShowSignaturePad(false)}>Cancelar</Button>
                </div>
            )}

            {showRejectionForm && (
                 <div className="space-y-4 p-4 border rounded-md bg-muted/50">
                    <Label htmlFor="rejection-comment">Motivo del rechazo</Label>
                    <Textarea id="rejection-comment" value={rejectionComment} onChange={(e) => setRejectionComment(e.target.value)} placeholder="Explica por qué se rechaza el reporte..." />
                    <div className="flex gap-2">
                        <Button onClick={handleReject} variant="destructive" disabled={isProcessing}>
                            {isProcessing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Confirmar Rechazo
                        </Button>
                        <Button variant="outline" onClick={() => setShowRejectionForm(false)}>Cancelar</Button>
                    </div>
                </div>
            )}
        </div>
      );
    }
    if (report.estado === 'aprobado' && !report.enviadoAlCliente) {
        return (
            <div className='space-y-4'>
                 <Alert variant="default" className="border-green-200 bg-green-50 dark:bg-green-950 dark:border-green-800">
                    <Check className="h-4 w-4 !text-green-600" />
                    <AlertTitle className="text-green-800 dark:text-green-300 font-semibold">Reporte Aprobado</AlertTitle>
                    <AlertDescription className="text-green-700 dark:text-green-400">
                        El resumen para el cliente ya está disponible. ¿Deseas enviarlo ahora?
                    </AlertDescription>
                </Alert>
                <Button onClick={handleSendToClient} disabled={isProcessing} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                    {isProcessing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                    Enviar a Cliente
                </Button>
            </div>
        )
    }
    if (report.estado === 'aprobado' && report.enviadoAlCliente) {
         return (
             <Alert variant="default" className="border-primary/20 bg-primary/5">
                <Send className="h-4 w-4 !text-primary" />
                <AlertTitle className="text-primary font-semibold">Enviado</AlertTitle>
                <AlertDescription className="text-foreground">
                    Este reporte ya fue enviado al cliente.
                </AlertDescription>
            </Alert>
         )
    }
    return <CardDescription>No hay acciones disponibles en este estado.</CardDescription>;
  };

  const renderTechnicianActions = () => {
    if (report.estado === 'pendiente') {
        return (
            <div>
                 <Button className="w-full" disabled={isProcessing}>
                    {isProcessing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                    Enviar a Revisión
                </Button>
            </div>
        )
    }
    if (report.estado === 'rechazado') {
        return (
            <div>
                <Alert variant="destructive">
                    <X className="h-4 w-4" />
                    <AlertTitle>Reporte Rechazado</AlertTitle>
                    <AlertDescription>
                        Tu supervisor ha rechazado este reporte. Revisa el historial para ver los comentarios y realiza las correcciones necesarias.
                    </AlertDescription>
                </Alert>
                <Button className="w-full mt-4">
                    <FileSignature className="mr-2 h-4 w-4" /> Editar y Reenviar
                </Button>
            </div>
        )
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
        {currentUserRole === 'admin_regional' || currentUserRole === 'super_admin' 
            ? renderSupervisorActions() 
            : renderTechnicianActions()
        }
      </CardContent>
    </Card>
  );
}
