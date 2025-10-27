'use client';
import { useState, useRef, useCallback } from 'react';
import SignatureCanvas from 'react-signature-canvas';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RefreshCw, Check, Loader2, MapPin } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import type { Geolocation } from '@/lib/types';

interface SignatureCaptureProps {
  onConfirm: (signature: { signatureUrl: string; geolocation?: Geolocation }) => void;
  title: string;
}

export function SignatureCapture({ onConfirm, title }: SignatureCaptureProps) {
  const sigCanvas = useRef<SignatureCanvas>(null);
  const [isSigned, setIsSigned] = useState(false);
  const [location, setLocation] = useState<Geolocation | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const { toast } = useToast();

  const captureLocation = useCallback(() => {
    if (navigator.geolocation) {
        setIsLocating(true);
        navigator.geolocation.getCurrentPosition(
            (position) => {
                setLocation({
                    lat: position.coords.latitude,
                    lng: position.coords.longitude,
                });
                setIsLocating(false);
                toast({ title: 'Ubicación capturada' });
            },
            () => {
                setIsLocating(false);
                toast({ variant: 'destructive', title: 'Error de Ubicación', description: 'No se pudo obtener la ubicación.' });
            }
        );
    }
  }, [toast]);

  const handleConfirmSignature = () => {
    if (sigCanvas.current && !sigCanvas.current.isEmpty()) {
      const dataURL = sigCanvas.current.getTrimmedCanvas().toDataURL('image/png');
      onConfirm({ signatureUrl: dataURL, geolocation: location || undefined });
      toast({ title: 'Firma guardada' });
    } else {
      toast({ variant: 'destructive', title: 'Firma Vacía', description: 'Por favor, proporciona una firma.' });
    }
  };

  const handleClear = () => {
    sigCanvas.current?.clear();
    setIsSigned(false);
    setLocation(null);
  };

  const handleEndStroke = () => {
    if (sigCanvas.current && !sigCanvas.current.isEmpty()) {
      setIsSigned(true);
      if (!location && !isLocating) {
        captureLocation();
      }
    } else {
      setIsSigned(false);
    }
  };

  return (
    <Card className="border-dashed w-full max-w-sm mx-auto">
      <CardContent className="p-4 space-y-2">
        <Label className="text-muted-foreground">{title}</Label>
        <div className="w-full h-40 bg-gray-100 dark:bg-muted/50 rounded-md mt-2">
          <SignatureCanvas
            ref={sigCanvas}
            penColor="black"
            canvasProps={{ className: 'w-full h-full' }}
            onEnd={handleEndStroke}
          />
        </div>
        <div className="text-xs text-muted-foreground h-4 flex items-center gap-1">
          {isLocating && <><Loader2 className="h-3 w-3 animate-spin" /> Capturando ubicación...</>}
          {location && <><MapPin className="h-3 w-3 text-primary" /> Ubicación capturada: {location.lat.toFixed(2)}, {location.lng.toFixed(2)}</>}
        </div>
      </CardContent>
      <CardFooter className="flex justify-end gap-2 p-4 pt-0">
        <Button variant="ghost" onClick={handleClear} size="sm"><RefreshCw className="mr-2 h-4 w-4" /> Borrar</Button>
        <Button onClick={handleConfirmSignature} disabled={!isSigned} size="sm"><Check className="mr-2 h-4 w-4" /> Confirmar Firma</Button>
      </CardFooter>
    </Card>
  );
}
