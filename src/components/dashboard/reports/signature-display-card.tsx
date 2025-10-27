'use client';
import type { SignatureData } from '@/lib/types';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { MapPin, Globe } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

interface SignatureDisplayCardProps {
  signatureData: SignatureData;
  signerName: string;
  role: string;
}

export function SignatureDisplayCard({ signatureData, signerName, role }: SignatureDisplayCardProps) {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    return (
        <div>
            <h4 className="font-semibold text-sm mb-2">Firma de Conformidad ({role})</h4>
            <div className="p-4 border rounded-lg bg-muted/50 flex flex-col sm:flex-row items-center gap-4">
                <div className="w-48 h-24 bg-white p-1 rounded-md flex-shrink-0">
                    <img src={signatureData.signatureUrl} alt={`Firma de ${signerName}`} className="w-full h-full object-contain" />
                </div>
                <div className="text-sm">
                    <p className="font-bold">{signerName}</p>
                    <p className="text-muted-foreground">Firmado el: {isClient ? format(parseISO(signatureData.timestamp), "PPPp", { locale: es }) : <Skeleton className="h-4 w-32" />}</p>
                    {signatureData.geolocation && (
                         <div className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            <span>
                                Capturado en: {signatureData.geolocation.lat.toFixed(4)}, {signatureData.geolocation.lng.toFixed(4)}
                                <a href={`https://www.google.com/maps?q=${signatureData.geolocation.lat},${signatureData.geolocation.lng}`} target="_blank" rel="noopener noreferrer" className="ml-1 text-primary hover:underline">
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
