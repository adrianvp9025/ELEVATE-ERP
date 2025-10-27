'use client';
import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { UploadCloud, X, Image as ImageIcon, FileText } from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';

interface FileUploadPreviewProps {
  onFileChange: (file: File | null) => void;
  accept?: string;
}

export function FileUploadPreview({ onFileChange, accept = "image/*" }: FileUploadPreviewProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [fileType, setFileType] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const allowedTypes = accept.split(',').map(t => t.trim());
      const isAllowed = allowedTypes.some(type => {
        if (type.endsWith('/*')) {
          return file.type.startsWith(type.slice(0, -1));
        }
        return file.type === type;
      });

      if (!isAllowed) {
         toast({ variant: 'destructive', title: 'Archivo inválido', description: `Por favor, selecciona un archivo de tipo: ${accept}` });
         return;
      }
      setFileType(file.type);
      setFileName(file.name);
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreview(reader.result as string);
        };
        reader.readAsDataURL(file);
      } else {
        setPreview(null);
      }
      onFileChange(file);
    }
  };

  const handleRemoveFile = () => {
    setPreview(null);
    setFileType(null);
    setFileName(null);
    onFileChange(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  };

  return (
    <Card className="border-dashed w-full">
      <CardContent className="p-4">
        {fileName ? (
          <div className="relative group w-fit mx-auto">
            <div className="w-48 h-48 rounded-md bg-muted flex flex-col items-center justify-center p-2 text-center">
              {preview ? (
                <Image
                  src={preview}
                  alt="Vista previa de la imagen"
                  width={150}
                  height={150}
                  className="object-cover h-full w-full rounded-md"
                />
              ) : (
                <FileText className="h-16 w-16 text-muted-foreground" />
              )}
              <p className="text-xs font-medium truncate mt-2 w-full">{fileName}</p>
            </div>
            <Button
              type="button"
              variant="destructive"
              size="icon"
              className="absolute -top-2 -right-2 h-7 w-7 rounded-full"
              onClick={handleRemoveFile}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        ) : (
           <div className="flex items-center justify-center w-full">
                <Label htmlFor="file-upload-dynamic" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-muted/50 hover:bg-muted">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <UploadCloud className="w-8 h-8 mb-4 text-muted-foreground" />
                        <p className="mb-2 text-sm text-muted-foreground text-center">
                            <span className="font-semibold">Click para subir</span> o arrastra y suelta
                        </p>
                    </div>
                    <Input id="file-upload-dynamic" type="file" className="hidden" ref={fileInputRef} onChange={handleFileChange} accept={accept} />
                </Label>
            </div> 
        )}
      </CardContent>
    </Card>
  );
}
