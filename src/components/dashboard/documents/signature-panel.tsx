'use client';
import type { Firmante } from '@/lib/types';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { CheckCircle, Clock, XCircle } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';

interface SignaturePanelProps {
  firmantes: Firmante[];
}

export function SignaturePanel({ firmantes }: SignaturePanelProps) {
  
  const empresaId = getCurrentEmpresaId();
  const { USUARIOS } = getCompanyData(empresaId);

  const getStatusInfo = (firmante: Firmante) => {
    switch(firmante.estado) {
        case 'FIRMADO':
            return { icon: <CheckCircle className="h-5 w-5 text-green-500" />, text: 'Firmado', color: 'text-green-500' };
        case 'RECHAZADO':
             return { icon: <XCircle className="h-5 w-5 text-red-500" />, text: 'Rechazado', color: 'text-red-500' };
        case 'PENDIENTE':
        default:
            return { icon: <Clock className="h-5 w-5 text-amber-500" />, text: 'Pendiente', color: 'text-amber-500' };
    }
  }

  return (
    <div className="space-y-4">
      <ul className="space-y-3">
        {firmantes.map((firmante, index) => {
          const user = USUARIOS.find(u => u.id === firmante.usuarioId);
          const status = getStatusInfo(firmante);
          return (
            <li key={firmante.usuarioId} className="flex items-center justify-between p-3 rounded-lg border bg-muted/20">
              <div className="flex items-center gap-3">
                <span className="text-lg font-bold text-muted-foreground">{index + 1}.</span>
                <Avatar>
                  <AvatarImage src={`https://placehold.co/40x40.png`} data-ai-hint="person avatar" />
                  <AvatarFallback>{user?.nombre.slice(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-sm">{user?.nombre}</p>
                  <p className="text-xs text-muted-foreground">{firmante.rol}</p>
                  {firmante.fechaFirma &&
                    <p className="text-xs text-muted-foreground">{format(parseISO(firmante.fechaFirma), 'd MMM yyyy, HH:mm', { locale: es })}</p>
                  }
                </div>
              </div>
              <div className={`flex items-center gap-2 text-sm font-medium ${status.color}`}>
                {status.icon}
                <span>{status.text}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
