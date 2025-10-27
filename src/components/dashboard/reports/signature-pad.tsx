'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileSignature, Loader2 } from 'lucide-react';
import { useState } from 'react';

interface SignaturePadProps {
  onSign: () => void;
}

export function SignaturePad({ onSign }: SignaturePadProps) {
  const [isSigning, setIsSigning] = useState(false);

  const handleSign = () => {
    setIsSigning(true);
    onSign();
  };

  return (
    <Card className="border-dashed">
      <CardHeader>
        <CardTitle>Firma del Supervisor</CardTitle>
        <CardDescription>
          Dibuja tu firma en el recuadro o sube una imagen. Tu firma confirma la aprobación de este reporte.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="w-full h-40 bg-gray-100 dark:bg-muted/50 rounded-md flex items-center justify-center">
          <p className="text-sm text-muted-foreground">(Área de firma simulada)</p>
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={handleSign} className="w-full" disabled={isSigning}>
            {isSigning ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FileSignature className="mr-2 h-4 w-4" />}
            {isSigning ? 'Procesando Firma...' : 'Firmar y Aprobar Reporte'}
        </Button>
      </CardFooter>
    </Card>
  );
}
