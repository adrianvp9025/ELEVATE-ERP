'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { UploadCloud, X, Image as ImageIcon, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from '@/lib/firebase';
import { v4 as uuidv4 } from 'uuid';


interface ImageUploaderProps {
  uploadedImages: string[];
  onImagesChange: (images: string[]) => void;
}

export function ImageUploader({ uploadedImages, onImagesChange }: ImageUploaderProps) {
  const { toast } = useToast();
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!storage) {
        toast({
            variant: "destructive",
            title: "Error de Configuración",
            description: "El servicio de almacenamiento de Firebase no está disponible. Revisa tu archivo .env.local."
        });
        return;
    }

    setIsUploading(true);
    toast({ title: 'Subiendo imagen...', description: 'Por favor, espera.'});

    try {
      const storageRef = ref(storage, `report-images/${uuidv4()}-${file.name}`);
      await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(storageRef);
      
      onImagesChange([...uploadedImages, downloadURL]);

      toast({
        title: 'Imagen Subida',
        description: 'La imagen ha sido subida y guardada exitosamente.',
      });
    } catch (error) {
      console.error("Error uploading image:", error);
      toast({
        variant: 'destructive',
        title: 'Error de Subida',
        description: 'No se pudo subir la imagen. Por favor, inténtalo de nuevo.',
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemoveImage = (index: number) => {
    // Note: This only removes from the local state. In a real app, you might want to delete the file from storage as well.
    const newImages = uploadedImages.filter((_, i) => i !== index);
    onImagesChange(newImages);
  };

  return (
    <Card className="border-dashed">
      <CardContent className="p-6">
        {uploadedImages.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-4">
            {uploadedImages.map((src, index) => (
              <div key={index} className="relative group">
                <Image
                  src={src}
                  alt={`Uploaded image ${index + 1}`}
                  width={150}
                  height={150}
                  className="rounded-md object-cover aspect-square"
                  data-ai-hint="elevator maintenance"
                />
                <Button
                  type="button"
                  variant="destructive"
                  size="icon"
                  className="absolute top-1 right-1 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => handleRemoveImage(index)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-10 text-center">
             <ImageIcon className="h-12 w-12 text-muted-foreground" />
            <p className="mt-2 text-sm text-muted-foreground">Aún no has subido imágenes.</p>
          </div>
        )}

        <div className="flex items-center justify-center w-full">
            <label htmlFor="image-upload" className="cursor-pointer">
              <Button type="button" variant="outline" asChild>
                  <span>
                    {isUploading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <UploadCloud className="mr-2 h-4 w-4" />}
                    {isUploading ? 'Subiendo...' : 'Añadir Imagen'}
                  </span>
              </Button>
              <Input id="image-upload" type="file" className="hidden" onChange={handleFileChange} disabled={isUploading} accept="image/*" />
            </label>
        </div>
      </CardContent>
    </Card>
  );
}
