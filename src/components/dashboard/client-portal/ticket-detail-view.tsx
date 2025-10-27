'use client';

import type { Pqrs } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { Calendar, User, Wrench, MessageSquare, Bot, File, CheckCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

interface TicketDetailViewClientProps {
  ticket: Pqrs;
}

export function TicketDetailViewClient({ ticket }: TicketDetailViewClientProps) {
  const empresaId = getCurrentEmpresaId();
  const { EQUIPOS, USUARIOS } = getCompanyData(empresaId);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'cerrado':
      case 'resuelto':
        return 'default';
      case 'en_progreso':
        return 'secondary';
      case 'abierto':
      default:
        return 'destructive';
    }
  };
  
  const equipo = ticket.equipoId ? EQUIPOS.find(e => e.id === ticket.equipoId) : null;
  const adminResponder = ticket.respondidaPorId ? USUARIOS.find(u => u.id === ticket.respondidaPorId) : null;
  
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap justify-between items-start gap-2">
            <div>
                <CardTitle className="text-2xl">{ticket.titulo}</CardTitle>
                <CardDescription>
                    Ticket #{ticket.id.toUpperCase()} - Creado el {isClient ? format(parseISO(ticket.fechaCreacion), "PPPp", { locale: es }) : <Skeleton className="h-4 w-40 inline-block" />}
                </CardDescription>
            </div>
            <Badge variant={getStatusBadgeVariant(ticket.estado)} className="text-base capitalize">
                {ticket.estado.replace('_', ' ')}
            </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
         <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <div className="flex items-start gap-3"><Calendar className="h-5 w-5 mt-1 text-primary" /><div><strong>Tipo:</strong><p className="capitalize">{ticket.tipo}</p></div></div>
            {equipo && <div className="flex items-start gap-3"><Wrench className="h-5 w-5 mt-1 text-primary" /><div><strong>Equipo Relacionado:</strong><p>{equipo.nombre}</p></div></div>}
        </div>
        <Separator />
        
        <div>
            <h4 className="font-semibold mb-2 flex items-center gap-2"><MessageSquare className="h-5 w-5" /> Tu Descripción del Problema</h4>
            <p className="text-muted-foreground whitespace-pre-wrap p-3 bg-muted/50 rounded-md">{ticket.descripcion}</p>
        </div>

        {ticket.archivoAdjuntoUrl && (
            <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2"><File className="h-5 w-5" /> Archivo Adjunto</h4>
                <a href={ticket.archivoAdjuntoUrl} target="_blank" rel="noopener noreferrer" className="text-primary underline">Ver archivo</a>
            </div>
        )}

        <Separator />

         <div>
            <h4 className="font-semibold mb-2">Respuesta</h4>
            {ticket.respuestaIA && !ticket.revisadoPorHumano && (
                <Alert variant="default" className="bg-blue-50 border-blue-200 dark:bg-blue-950 dark:border-blue-800 mb-4">
                    <Bot className="h-4 w-4 !text-blue-600" />
                    <AlertTitle className="text-blue-800 dark:text-blue-300 font-semibold">Respuesta del Asistente IA</AlertTitle>
                    <AlertDescription className="text-blue-700 dark:text-blue-400">
                        {ticket.respuestaIA}
                    </AlertDescription>
                </Alert>
            )}

            {ticket.respuestaAdministrador && (
                 <Alert variant="default" className="bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800">
                    <CheckCircle className="h-4 w-4 !text-green-600" />
                    <AlertTitle className="text-green-800 dark:text-green-300 font-semibold">Respuesta de nuestro equipo</AlertTitle>
                    <AlertDescription className="text-green-700 dark:text-green-400">
                       <p className="whitespace-pre-wrap">{ticket.respuestaAdministrador}</p>
                       {adminResponder && ticket.fechaRespuesta &&
                        <p className="text-xs mt-2">Respondido por {adminResponder.nombre} el {isClient ? format(parseISO(ticket.fechaRespuesta), "PPPp", { locale: es }) : <Skeleton className="h-3 w-32" />}.</p>
                       }
                    </AlertDescription>
                </Alert>
            )}

             {!ticket.respuestaIA && !ticket.respuestaAdministrador && (
                <p className="text-sm text-muted-foreground">Aún no hay una respuesta para tu ticket. Nuestro equipo lo está revisando.</p>
            )}

         </div>

      </CardContent>
    </Card>
  );
}
