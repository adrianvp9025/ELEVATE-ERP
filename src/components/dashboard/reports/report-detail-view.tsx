'use client';

import type { ReporteTecnico } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { EQUIPOS, USUARIOS, ZONAS_DE_TRABAJO, CLIENTES } from '@/lib/data';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { Calendar, User, Wrench, MapPin, Wand2, FileText, Image as ImageIcon, MessageSquare, ShieldCheck, Download, FileSignature } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Image from 'next/image';
import { ReportHistoryTimeline } from './report-history-timeline';
import { ReportActions } from './report-actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { generateReportPdf } from '@/lib/pdf-generator';
import { useToast } from '@/hooks/use-toast';
import { SignatureDisplayCard } from './signature-display-card';
import { FacialValidationDisplayCard } from './facial-validation-display-card';
import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

interface ReportDetailViewProps {
  report: ReporteTecnico;
}

export function ReportDetailView({ report }: ReportDetailViewProps) {
  const { toast } = useToast();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  
  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'aprobado': return 'default';
      case 'en_revision': return 'secondary';
      case 'rechazado': return 'destructive';
      case 'pendiente': default: return 'outline';
    }
  };

  const getStatusText = (status: string) => {
    const map: { [key: string]: string } = {
        pendiente: 'Pendiente', en_revision: 'En Revisión',
        aprobado: 'Aprobado', rechazado: 'Rechazado'
    };
    return map[status];
  };

  const equipo = EQUIPOS.find(e => e.id === report.equipoId);
  const tecnico = USUARIOS.find(u => u.id === report.tecnicoId);
  const cliente = CLIENTES.find(c => c.id === report.clienteId);
  const zona = ZONAS_DE_TRABAJO.find(z => z.id === report.zonaTrabajoId);
  const approver = report.aprobadoPorId ? USUARIOS.find(u => u.id === report.aprobadoPorId) : null;
  
  const handleDownloadPdf = () => {
    if (cliente && tecnico && equipo) {
        generateReportPdf(report, cliente, tecnico, equipo);
    } else {
         toast({
            variant: "destructive",
            title: "Error de Datos",
            description: "No se puede generar el PDF porque faltan algunos datos del reporte.",
        });
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
            <Card>
                <CardHeader>
                    <div className="flex flex-wrap justify-between items-start gap-2">
                        <div>
                            <CardTitle className="text-2xl">Reporte Técnico #{report.id.split('-')[1]}</CardTitle>
                            <CardDescription>
                                Creado el {isClient ? format(parseISO(report.fechaCreacion), "PPPp", { locale: es }) : <Skeleton className="h-4 w-40" />}
                            </CardDescription>
                        </div>
                        <Badge variant={getStatusBadgeVariant(report.estado)} className="text-base">
                            {getStatusText(report.estado)}
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="flex items-start gap-3"><Wrench className="h-5 w-5 mt-1 text-primary" /><div><strong>Equipo:</strong><p>{equipo?.nombre}</p></div></div>
                        <div className="flex items-start gap-3"><User className="h-5 w-5 mt-1 text-primary" /><div><strong>Técnico:</strong><p>{tecnico?.nombre}</p></div></div>
                        <div className="flex items-start gap-3"><MapPin className="h-5 w-5 mt-1 text-primary" /><div><strong>Zona:</strong><p>{zona?.nombreZona}</p></div></div>
                        {approver && <div className="flex items-start gap-3"><ShieldCheck className="h-5 w-5 mt-1 text-primary" /><div><strong>Aprobado por:</strong><p>{approver.nombre}</p></div></div>}
                    </div>
                    <Separator />
                    <div>
                        <h4 className="font-semibold mb-2 flex items-center gap-2"><FileText className="h-5 w-5" /> Descripción Técnica</h4>
                        <p className="text-muted-foreground whitespace-pre-wrap">{report.descripcion}</p>
                    </div>
                     <div>
                        <h4 className="font-semibold mb-2 flex items-center gap-2"><MessageSquare className="h-5 w-5" /> Observaciones</h4>
                        <p className="text-muted-foreground whitespace-pre-wrap">{report.observaciones || 'Sin observaciones.'}</p>
                    </div>
                    
                    {report.resumenIA && (
                         <Alert variant="default" className="bg-primary/5 border-primary/20">
                            <Wand2 className="h-4 w-4 !text-primary" />
                            <AlertTitle className="text-primary font-semibold">Resumen para el Cliente (IA)</AlertTitle>
                            <AlertDescription className="text-foreground">
                                {report.resumenIA}
                            </AlertDescription>
                        </Alert>
                    )}

                    {report.imagenes.length > 0 && (
                        <div>
                             <h4 className="font-semibold mb-2 flex items-center gap-2"><ImageIcon className="h-5 w-5" /> Evidencia Fotográfica</h4>
                             <Carousel className="w-full max-w-lg mx-auto">
                                <CarouselContent>
                                    {report.imagenes.map((img, index) => (
                                    <CarouselItem key={index}>
                                        <div className="p-1">
                                        <Card>
                                            <CardContent className="flex aspect-video items-center justify-center p-0 overflow-hidden rounded-lg">
                                                <Image src={img} alt={`Evidencia ${index + 1}`} width={600} height={400} className="object-cover" data-ai-hint="elevator maintenance" />
                                            </CardContent>
                                        </Card>
                                        </div>
                                    </CarouselItem>
                                    ))}
                                </CarouselContent>
                                <CarouselPrevious />
                                <CarouselNext />
                            </Carousel>
                        </div>
                    )}
                    <Separator />
                    <div>
                        <h4 className="font-semibold mb-2 flex items-center gap-2"><FileSignature className="h-5 w-5" /> Validaciones de Conformidad</h4>
                        <div className="grid sm:grid-cols-2 gap-4">
                            {tecnico && (report.firmaTecnico || report.tecnicoFacialValidation) && (
                                report.firmaTecnico 
                                ? <SignatureDisplayCard signatureData={report.firmaTecnico} signerName={tecnico.nombre} role="Técnico Responsable" />
                                : <FacialValidationDisplayCard validationData={report.tecnicoFacialValidation!} signerName={tecnico.nombre} role="Técnico Responsable" />
                            )}
                            
                            {cliente && (report.firmaCliente || report.clienteFacialValidation) && (
                                report.firmaCliente
                                ? <SignatureDisplayCard signatureData={report.firmaCliente} signerName={cliente.contactoPrincipal} role="Cliente" />
                                : <FacialValidationDisplayCard validationData={report.clienteFacialValidation!} signerName={cliente.contactoPrincipal} role="Cliente" />
                            )}
                        </div>
                        {(!report.firmaTecnico && !report.tecnicoFacialValidation && !report.firmaCliente && !report.clienteFacialValidation) && (
                            <p className="text-sm text-muted-foreground text-center py-4">Este reporte aún no tiene validaciones.</p>
                        )}
                    </div>
                </CardContent>
                 <CardFooter>
                    <Button variant="outline" onClick={handleDownloadPdf}>
                        <Download className="mr-2 h-4 w-4"/>
                        Descargar PDF
                    </Button>
                </CardFooter>
            </Card>
        </div>

        <div className="space-y-6">
            <ReportActions report={report} />
            <Card>
                <CardHeader>
                    <CardTitle>Historial del Reporte</CardTitle>
                </CardHeader>
                <CardContent>
                    <ReportHistoryTimeline history={report.historialCambios} />
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
