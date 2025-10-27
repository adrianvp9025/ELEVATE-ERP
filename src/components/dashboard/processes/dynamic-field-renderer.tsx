'use client';
import type { DynamicFormField } from '@/lib/types';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { SignatureCapture } from '@/components/dashboard/reports/signature-capture';
import { FacialValidationCapture } from '@/components/shared/facial-validation-capture';
import { Button } from '@/components/ui/button';
import { MapPin } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { FileUploadPreview } from '@/components/shared/file-upload-preview';

interface DynamicFieldRendererProps {
  field: DynamicFormField;
  value: any;
  onChange: (value: any) => void;
}

export function DynamicFieldRenderer({ field, value, onChange }: DynamicFieldRendererProps) {
  const { toast } = useToast();

  const handleGpsCapture = () => {
    if (!navigator.geolocation) {
      toast({ variant: 'destructive', title: 'Navegador no compatible', description: 'La geolocalización no está disponible en tu navegador.' });
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const location = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        onChange(location);
        toast({ title: 'Ubicación Capturada', description: `Lat: ${location.lat.toFixed(4)}, Lng: ${location.lng.toFixed(4)}` });
      },
      () => {
        toast({ variant: 'destructive', title: 'Error de Ubicación', description: 'No se pudo obtener la ubicación. Habilita los permisos.' });
      }
    );
  };

  const renderField = () => {
    switch (field.type) {
      case 'text':
        return <Input id={field.id} type="text" placeholder={field.placeholder} value={value || ''} onChange={(e) => onChange(e.target.value)} />;
      case 'textarea':
        return <Textarea id={field.id} placeholder={field.placeholder} value={value || ''} onChange={(e) => onChange(e.target.value)} />;
      case 'number':
        return <Input id={field.id} type="number" placeholder={field.placeholder} value={value || ''} onChange={(e) => onChange(Number(e.target.value))} />;
      case 'checkbox':
        return (
          <div className="flex items-center space-x-2 pt-2">
            <Checkbox id={field.id} checked={!!value} onCheckedChange={(checked) => onChange(checked)} />
            <label htmlFor={field.id} className="text-sm font-medium leading-none cursor-pointer">
              {field.label}
            </label>
          </div>
        );
      case 'select':
        return (
          <Select onValueChange={onChange} value={value}>
            <SelectTrigger id={field.id}><SelectValue placeholder={field.placeholder} /></SelectTrigger>
            <SelectContent>
              {field.options?.map(option => (
                <SelectItem key={option} value={option}>{option}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        );
      case 'date':
        return <Input id={field.id} type="date" value={value || ''} onChange={(e) => onChange(e.target.value)} />;
      case 'signature':
        return <SignatureCapture title="Captura de Firma" onConfirm={(sig) => onChange(sig)} />;
      case 'image':
        return <FileUploadPreview onFileChange={(file) => onChange(file)} accept="image/*,application/pdf" />;
      case 'gps':
        return (
          <div className="flex items-center gap-4">
            <Button id={field.id} type="button" variant="outline" onClick={handleGpsCapture}><MapPin className="mr-2 h-4 w-4"/> Capturar Ubicación GPS</Button>
            {value && <span className="text-xs text-muted-foreground">{`Lat: ${value.lat.toFixed(4)}, Lng: ${value.lng.toFixed(4)}`}</span>}
          </div>
        );
      case 'facial_validation':
        return <FacialValidationCapture title="Validación Facial" onConfirm={(validation) => onChange(validation)} />;
      default:
        return <p className="text-destructive text-sm">Tipo de campo no soportado: {field.type}</p>;
    }
  };

  // Checkbox tiene su propia Label para el click
  if (field.type === 'checkbox') {
    return renderField();
  }

  return (
    <div className="space-y-2">
      <Label htmlFor={field.id}>
        {field.label} {field.required && <span className="text-destructive">*</span>}
      </Label>
      {renderField()}
    </div>
  );
}
