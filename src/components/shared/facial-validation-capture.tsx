'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RefreshCw, Check, Loader2, MapPin, Video, Camera, UserCheck } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import type { Geolocation } from '@/lib/types';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

interface FacialValidationCaptureProps {
  onConfirm: (validation: { imageUrl: string; geolocation?: Geolocation }) => void;
  title: string;
}

export function FacialValidationCapture({ onConfirm, title }: FacialValidationCaptureProps) {
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [location, setLocation] = useState<Geolocation | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const captureLocation = useCallback(() => {
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
        (position) => {
            setLocation({
                lat: position.coords.latitude,
                lng: position.coords.longitude,
            });
            setIsLocating(false);
            toast({ title: 'Ubicación capturada con éxito' });
        },
        () => {
            setIsLocating(false);
            toast({ variant: 'destructive', title: 'Error de Ubicación', description: 'No se pudo obtener la ubicación. Por favor, habilita los permisos en tu navegador.' });
        }
    );
  }, [toast]);

  useEffect(() => {
    const getCameraPermission = async () => {
      if (hasCameraPermission === null) {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ video: true });
          setHasCameraPermission(true);
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
          captureLocation();
        } catch (error) {
          console.error('Error accessing camera:', error);
          setHasCameraPermission(false);
          toast({
            variant: 'destructive',
            title: 'Acceso a la cámara denegado',
            description: 'Por favor, habilita los permisos de la cámara en tu navegador para usar esta función.',
          });
        }
      }
    };
    getCameraPermission();
  }, [hasCameraPermission, toast, captureLocation]);

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
        setIsProcessing(true);
        const video = videoRef.current;
        const canvas = canvasRef.current;
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const context = canvas.getContext('2d');
        context?.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        setCapturedImage(canvas.toDataURL('image/png'));
        setIsProcessing(false);
    }
  };

  const handleConfirm = () => {
    if (capturedImage) {
      onConfirm({
        imageUrl: capturedImage,
        geolocation: location || undefined
      });
    }
  };

  const handleRetry = () => {
    setCapturedImage(null);
  };

  return (
    <Card className="border-dashed w-full max-w-sm mx-auto">
      <CardContent className="p-4 space-y-2">
        <Label className="text-muted-foreground">{title}</Label>
        
        <div className="w-full aspect-square bg-gray-900 rounded-md flex items-center justify-center mt-2 relative overflow-hidden">
          {hasCameraPermission === false ? (
              <Alert variant="destructive" className="m-4">
                  <AlertTitle>Cámara No Disponible</AlertTitle>
                  <AlertDescription>Habilita los permisos de cámara y recarga la página.</AlertDescription>
              </Alert>
          ) : (
            <>
                <video ref={videoRef} className={`w-full h-full object-cover ${capturedImage ? 'hidden' : 'block'}`} autoPlay muted playsInline />
                <canvas ref={canvasRef} className="hidden" />
                {capturedImage && <img src={capturedImage} alt="Captura Facial" className="w-full h-full object-cover" />}
            </>
          )}
        </div>
        
        <div className="text-xs text-muted-foreground h-4 flex items-center gap-1">
            {isLocating && <><Loader2 className="h-3 w-3 animate-spin" /> Capturando ubicación...</>}
            {location && <><MapPin className="h-3 w-3 text-primary" /> Ubicación capturada: {location.lat.toFixed(2)}, {location.lng.toFixed(2)}</>}
        </div>
      </CardContent>
      <CardFooter className="flex justify-end gap-2 p-4 pt-0">
        {capturedImage ? (
            <>
                <Button variant="ghost" onClick={handleRetry} size="sm"><RefreshCw className="mr-2 h-4 w-4"/> Reintentar</Button>
                <Button onClick={handleConfirm} size="sm"><Check className="mr-2 h-4 w-4"/> Confirmar Validación</Button>
            </>
        ) : (
            <Button onClick={handleCapture} disabled={!hasCameraPermission || isProcessing} size="sm" className="w-full">
                {isProcessing ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Camera className="mr-2 h-4 w-4"/>}
                Capturar Foto
            </Button>
        )}
      </CardFooter>
    </Card>
  );
}
