'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { FileSignature, Loader2 } from 'lucide-react';
import { useState } from 'react';
import type { Firmante } from '@/lib/types';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';

interface SignatureDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  firmante: Firmante;
  onConfirm: (firmante: Firmante) => void;
}

export function SignatureDialog({ isOpen, onOpenChange, firmante, onConfirm }: SignatureDialogProps) {
    const [isSigning, setIsSigning] = useState(false);
    const { toast } = useToast();
    const empresaId = getCurrentEmpresaId();
    const { USUARIOS } = getCompanyData(empresaId);
    const user = USUARIOS.find(u => u.id === firmante.usuarioId);

    const handleSign = () => {
        setIsSigning(true);
        // Simulate API call to signature service
        setTimeout(() => {
            toast({
                title: "Firma Exitosa",
                description: `El documento ha sido firmado digitalmente por ${user?.nombre}.`
            });
            onConfirm(firmante);
            setIsSigning(false);
            onOpenChange(false);
        }, 1500);
    };

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md">
            <DialogHeader>
                <DialogTitle>Panel de Firma Digital</DialogTitle>
                <DialogDescription>
                    Estás a punto de firmar este documento como <strong>{user?.nombre}</strong>. Esta acción es legalmente vinculante (simulación).
                </DialogDescription>
            </DialogHeader>
            
            <Card className="border-dashed">
                <CardContent className="p-6">
                    <div className="w-full h-40 bg-gray-100 dark:bg-muted/50 rounded-md flex items-center justify-center">
                        <p className="text-sm text-muted-foreground">(Área de firma simulada)</p>
                    </div>
                </CardContent>
            </Card>

            <DialogFooter className="sm:justify-between">
                 <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isSigning}>
                    Cancelar
                </Button>
                <Button onClick={handleSign} disabled={isSigning}>
                    {isSigning ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FileSignature className="mr-2 h-4 w-4" />}
                    {isSigning ? 'Procesando...' : 'Confirmar y Firmar'}
                </Button>
            </DialogFooter>
        </DialogContent>
        </Dialog>
    );
}
