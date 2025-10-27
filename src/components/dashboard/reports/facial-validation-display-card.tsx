'use client';
import type { FacialValidationData } from '@/lib/types';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { MapPin, Globe, UserCheck } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

interface FacialValidationDisplayCardProps {
  validationData: FacialValidationData;
  signerName: string;
  role: string;
}

export function FacialValidationDisplayCard({ validationData, signerName, role }: FacialValidationDisplayCardProps) {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    return (
        <div>
            <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                <UserCheck className="h-4 w-4" />
                Validación Facial ({role})
            </h4>
            <div className="p-4 border rounded-lg bg-muted/50 flex flex-col sm:flex-row items-center gap-4">
                <Image 
                    src={validationData.imageUrl} 
                    alt={`Validación de ${signerName}`} 
                    width={80}
                    height={80}
                    className="rounded-full object-cover aspect-square border-2 border-primary"
                    data-ai-hint="person face"
                />
                <div className="text-sm">
                    <p className="font-bold">{signerName}</p>
                    <p className="text-muted-foreground">Validado el: {isClient ? format(parseISO(validationData.timestamp), "PPPp", { locale: es }) : <Skeleton className="h-4 w-32" />}</p>
                    {validationData.geolocation && (
                         <div className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            <span>
                                Capturado en: {validationData.geolocation.lat.toFixed(4)}, {validationData.geolocation.lng.toFixed(4)}
                                <a href={`https://www.google.com/maps?q=${validationData.geolocation.lat},${validationData.geolocation.lng}`} target="_blank" rel="noopener noreferrer" className="ml-1 text-primary hover:underline">
                                    <Globe className="inline h-3 w-3" />
                                </a>
                            </span>
                         </div>
                    )}
                </div>
            </div>
        </div>
    );
}
