'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ImageUploader } from './image-uploader';
import { EQUIPOS } from '@/lib/data';
import { ArrowLeft, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { SignatureCapture } from './signature-capture';
import type { SignatureData, FacialValidationData } from '@/lib/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FacialValidationCapture } from '@/components/shared/facial-validation-capture';

export function ReportForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [equipoId, setEquipoId] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [observaciones, setObservaciones] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [technicianSignature, setTechnicianSignature] = useState<SignatureData | null>(null);
  const [technicianFacialValidation, setTechnicianFacialValidation] = useState<FacialValidationData | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!equipoId || !descripcion || (!technicianSignature && !technicianFacialValidation)) {
      toast({
        variant: 'destructive',
        title: 'Campos incompletos',
        description: 'Por favor, completa equipo, descripción y una forma de validación (firma o facial).',
      });
      return;
    }
    
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
        toast({
            title: 'Reporte Creado',
            description: 'El reporte ha sido creado y enviado a revisión.',
        });
        router.push('/dashboard/reports');
    }, 1500);
  };
  
  const hasValidation = technicianSignature || technicianFacialValidation;

  return (
    <form onSubmit={handleSubmit}>
      <Card>
        <CardHeader>
          <CardTitle>Detalles del Reporte</CardTitle>
          <CardDescription>Completa la información sobre la intervención técnica realizada.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="equipo">Equipo Intervenido</Label>
            <Select value={equipoId} onValueChange={setEquipoId}>
              <SelectTrigger id="equipo">
                <SelectValue placeholder="Selecciona un equipo" />
              </SelectTrigger>
              <SelectContent>
                {EQUIPOS.map(equipo => (
                  <SelectItem key={equipo.id} value={equipo.id}>
                    {equipo.nombre}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="descripcion">Descripción Técnica</Label>
            <Textarea
              id="descripcion"
              placeholder="Describe detalladamente el trabajo realizado..."
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              rows={6}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="observaciones">Observaciones Adicionales</Label>
            <Textarea
              id="observaciones"
              placeholder="Añade cualquier observación o recomendación para el cliente o supervisor..."
              value={observaciones}
              onChange={(e) => setObservaciones(e.target.value)}
              rows={3}
            />
          </div>
          <div className="space-y-2">
            <Label>Evidencia Fotográfica</Label>
            <ImageUploader uploadedImages={images} onImagesChange={setImages} />
          </div>
           <div className="space-y-2">
            <Label>Validación del Técnico</Label>
            {hasValidation ? (
               <div className="flex flex-col items-center gap-2 p-4 border rounded-md bg-muted/50">
                  {technicianSignature && <img src={technicianSignature.signatureUrl} alt="Firma del técnico" className="h-24 w-60 object-contain bg-white p-1 rounded-md" />}
                  {technicianFacialValidation && <img src={technicianFacialValidation.imageUrl} alt="Validación facial" className="h-24 w-24 object-cover rounded-full" />}
                  <Button variant="link" onClick={() => { setTechnicianSignature(null); setTechnicianFacialValidation(null); }}>Realizar de nuevo</Button>
               </div>
            ) : (
                <Tabs defaultValue="signature" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="signature">Firma Digital</TabsTrigger>
                        <TabsTrigger value="facial">Validación Facial</TabsTrigger>
                    </TabsList>
                    <TabsContent value="signature" className="pt-4">
                        <SignatureCapture
                            title="Firma del técnico que realizó el trabajo"
                            onConfirm={(sig) => setTechnicianSignature({ ...sig })}
                        />
                    </TabsContent>
                    <TabsContent value="facial" className="pt-4">
                        <FacialValidationCapture 
                            title="Validación facial del técnico"
                            onConfirm={(validation) => setTechnicianFacialValidation({ ...validation })}
                        />
                    </TabsContent>
                </Tabs>
            )}
          </div>
        </CardContent>
        <CardFooter className="flex justify-between">
            <Button variant="outline" type="button" onClick={() => router.back()}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Cancelar
            </Button>
            <Button type="submit" disabled={isSubmitting}>
                <Send className="mr-2 h-4 w-4" />
                {isSubmitting ? 'Enviando...' : 'Enviar a Supervisor'}
            </Button>
        </CardFooter>
      </Card>
    </form>
  );
}
