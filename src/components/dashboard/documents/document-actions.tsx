'use client';
import { useState } from 'react';
import type { Documento, Firmante, HistorialCambio } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { SignaturePanel } from './signature-panel';
import { useToast } from '@/hooks/use-toast';
import { SignatureDialog } from './signature-dialog';
import { Check, Download, Loader2, ShieldCheck, X } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';

interface DocumentActionsProps {
  document: Documento;
  setDocument: React.Dispatch<React.SetStateAction<Documento>>;
}

export function DocumentActions({ document, setDocument }: DocumentActionsProps) {
    const { toast } = useToast();
    const [isProcessing, setIsProcessing] = useState(false);
    const [rejectionComment, setRejectionComment] = useState("");
    const [isSignatureDialogOpen, setIsSignatureDialogOpen] = useState(false);

    const empresaId = getCurrentEmpresaId();
    const { USUARIOS } = getCompanyData(empresaId);

    // Simulate the current logged-in user. In a real app, this would come from an auth context.
    const currentUserId = 'user-2'; 
    
    const nextSigner = document.firmantes.find(f => f.estado === 'PENDIENTE');
    const isCurrentUserTurn = nextSigner?.usuarioId === currentUserId;

    const handleConfirmSignature = (firmanteToUpdate: Firmante) => {
        setIsProcessing(true);
        setTimeout(() => {
            const newHistoryEntry: HistorialCambio = {
                fecha: new Date().toISOString(),
                usuarioId: firmanteToUpdate.usuarioId,
                accion: `Aprobado y Firmado por ${firmanteToUpdate.rol}`,
            };

            const updatedFirmantes = document.firmantes.map(f =>
                f.usuarioId === firmanteToUpdate.usuarioId
                    ? { ...f, estado: 'FIRMADO' as const, fechaFirma: new Date().toISOString() }
                    : f
            );

            const allSigned = updatedFirmantes.every(f => f.estado === 'FIRMADO');
            
            setDocument(prevDoc => ({
                ...prevDoc,
                firmantes: updatedFirmantes,
                estadoFirmas: allSigned ? 'COMPLETADO' : 'PENDIENTE',
                historialAprobacion: [...prevDoc.historialAprobacion, newHistoryEntry]
            }));

            toast({ title: 'Firma Exitosa', description: 'El documento ha sido firmado.' });
            setIsProcessing(false);
        }, 1500);
    };

    const handleReject = () => {
        if (!rejectionComment) {
            toast({ variant: 'destructive', title: 'Comentario requerido', description: 'Debes justificar el rechazo.' });
            return;
        }
        setIsProcessing(true);
        setTimeout(() => {
            const firmanteToUpdate = nextSigner!;
             const newHistoryEntry: HistorialCambio = {
                fecha: new Date().toISOString(),
                usuarioId: firmanteToUpdate.usuarioId,
                accion: `Rechazado por ${firmanteToUpdate.rol}`,
                comentario: rejectionComment,
            };

            const updatedFirmantes = document.firmantes.map(f =>
                f.usuarioId === firmanteToUpdate.usuarioId
                    ? { ...f, estado: 'RECHAZADO' as const, fechaFirma: new Date().toISOString(), motivoRechazo: rejectionComment }
                    : f
            );
            
            setDocument(prevDoc => ({
                ...prevDoc,
                firmantes: updatedFirmantes,
                estadoFirmas: 'RECHAZADO',
                historialAprobacion: [...prevDoc.historialAprobacion, newHistoryEntry]
            }));

            toast({ variant: 'destructive', title: 'Documento Rechazado' });
            setIsProcessing(false);
            setRejectionComment('');
        }, 1500);
    };

    const renderCompletedState = () => (
        <Card>
            <CardHeader>
                <CardTitle>Documento Completado</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <Alert variant="default" className="bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800">
                    <Check className="h-4 w-4 !text-green-600" />
                    <AlertTitle>¡Aprobado!</AlertTitle>
                    <AlertDescription>
                        Todas las firmas han sido recolectadas. El documento está cerrado.
                    </AlertDescription>
                </Alert>
                <div className="border p-4 rounded-lg space-y-2 bg-background">
                     <h4 className="font-semibold flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-primary"/>Sello de Verificación</h4>
                     <p className="text-xs text-muted-foreground">Hash SHA-256 (simulado):</p>
                     <p className="text-xs font-mono break-all">{document.hashDocumento}</p>
                     <Button variant="secondary" size="sm" className="w-full">Verificar Integridad</Button>
                </div>
                 <Button className="w-full" disabled><Download className="mr-2 h-4 w-4"/>Descargar PDF Firmado (Sim.)</Button>
            </CardContent>
        </Card>
    );

    const renderRejectedState = () => (
         <Card>
            <CardHeader>
                <CardTitle>Documento Rechazado</CardTitle>
            </CardHeader>
            <CardContent>
                 <Alert variant="destructive">
                    <X className="h-4 w-4" />
                    <AlertTitle>Proceso Detenido</AlertTitle>
                    <AlertDescription>
                        Este documento ha sido rechazado y no puede continuar. Se debe generar una nueva versión.
                    </AlertDescription>
                </Alert>
            </CardContent>
        </Card>
    );

    const renderPendingState = () => (
        <Card>
            <CardHeader>
                <CardTitle>Flujo de Firmas</CardTitle>
                <CardDescription>Firmantes requeridos en orden de aprobación.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <SignaturePanel firmantes={document.firmantes} />
                {isCurrentUserTurn ? (
                    <div className="p-4 border rounded-lg bg-muted/50 space-y-4">
                        <p className="text-sm font-semibold">Es tu turno para revisar y firmar.</p>
                        <div className="space-y-2">
                            <Label htmlFor="rejection-comment">Comentario para rechazo:</Label>
                            <Textarea id="rejection-comment" value={rejectionComment} onChange={e => setRejectionComment(e.target.value)} placeholder="Si rechazas, explica por qué..." />
                        </div>
                        <div className="flex gap-2">
                            <Button onClick={() => setIsSignatureDialogOpen(true)} disabled={isProcessing} className="flex-1">
                                {isProcessing ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Check className="mr-2 h-4 w-4" />}
                                Aprobar
                            </Button>
                            <Button variant="destructive" onClick={handleReject} disabled={isProcessing || !rejectionComment} className="flex-1">
                                {isProcessing ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <X className="mr-2 h-4 w-4" />}
                                Rechazar
                            </Button>
                        </div>
                    </div>
                ) : (
                    <Alert>
                        <AlertTitle>En espera</AlertTitle>
                        <AlertDescription>
                            Esperando la aprobación de <strong>{USUARIOS.find(u => u.id === nextSigner?.usuarioId)?.nombre}</strong>.
                        </AlertDescription>
                    </Alert>
                )}
            </CardContent>
             {isSignatureDialogOpen && nextSigner && (
                <SignatureDialog
                    isOpen={isSignatureDialogOpen}
                    onOpenChange={setIsSignatureDialogOpen}
                    firmante={nextSigner}
                    onConfirm={handleConfirmSignature}
                />
            )}
        </Card>
    );

    switch(document.estadoFirmas) {
        case 'COMPLETADO': return renderCompletedState();
        case 'RECHAZADO': return renderRejectedState();
        case 'PENDIENTE':
        default:
             return renderPendingState();
    }
}
