'use client';
import { useState } from 'react';
import type { ReporteTecnico, SignatureData, FacialValidationData } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { Calendar, User, Wrench, MessageSquare, Wand2, FileText, Image as ImageIcon, ShieldCheck, Download, FileSignature } from 'lucide-react';
import Image from 'next/image';
import { SignatureCapture } from '@/components/dashboard/reports/signature-capture';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { generateReportPdf } from '@/lib/pdf-generator';
import { SignatureDisplayCard } from '../reports/signature-display-card';
import { FacialValidationDisplayCard } from '../reports/facial-validation-display-card';
import { FacialValidationCapture } from '@/components/shared/facial-validation-capture';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';


interface ReportDetailViewClientProps {
  initialReport: ReporteTecnico;
}

export function ReportDetailViewClient({ initialReport }: ReportDetailViewClientProps) {
    const [report, setReport] = useState<ReporteTecnico>(initialReport);
    const { toast } = useToast();

    const empresaId = getCurrentEmpresaId();
    const { EQUIPOS, USUARIOS, CLIENTES } = getCompanyData(empresaId);

    const equipo = EQUIPOS.find(e => e.id === report.equipoId);
    const tecnico = USUARIOS.find(u => u.id === report.tecnicoId);
    const clienteUser = USUARIOS.find(u => u.rol === 'cliente'); // Simulating logged-in client
    const cliente = CLIENTES.find(c => c.id === report.clienteId);

    const handleClientSign = (signature: { signatureUrl: string; geolocation?: { lat: number; lng: number }}) => {
        setReport(prev => ({
            ...prev,
            firmaCliente: {
                signatureUrl: signature.signatureUrl,
                timestamp: new Date().toISOString(),
                geolocation: signature.geolocation,
            },
            estadoFirmaCliente: 'firmado',
        }));
        toast({
            title: 'Reporte Aceptado',
            description: 'Has firmado el reporte de conformidad. Gracias.',
        });
    };
    
    const handleClientFacialValidation = (validation: { imageUrl: string; geolocation?: { lat: number; lng: number }}) => {
        setReport(prev => ({
            ...prev,
            clienteFacialValidation: {
                imageUrl: validation.imageUrl,
                timestamp: new Date().toISOString(),
                geolocation: validation.geolocation,
            },
            estadoFirmaCliente: 'firmado',
        }));
        toast({
            title: 'Reporte Aceptado',
            description: 'Has validado el reporte con tu rostro. Gracias.',
        });
    };
    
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
        <Card>
            <CardHeader>
                <div className="flex flex-wrap justify-between items-start gap-2">
                    <div>
                        <CardTitle className="text-2xl">Reporte de Servicio #{report.id.split('-')[1]}</CardTitle>
                        <CardDescription>
                            Realizado el {format(parseISO(report.fechaCreacion), "PPP", { locale: es })}
                        </CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                    <div className="flex items-start gap-3"><Wrench className="h-5 w-5 mt-1 text-primary" /><div><strong>Equipo:</strong><p>{equipo?.nombre}</p></div></div>
                    <div className="flex items-start gap-3"><User className="h-5 w-5 mt-1 text-primary" /><div><strong>Técnico:</strong><p>{tecnico?.nombre}</p></div></div>
                </div>
                 <Separator />
                <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2"><FileText className="h-5 w-5" /> Resumen del Servicio (IA)</h4>
                    <p className="text-muted-foreground whitespace-pre-wrap p-3 bg-muted/50 rounded-md">{report.resumenIA || 'No hay resumen disponible.'}</p>
                </div>
                {report.imagenes.length > 0 && (
                     <div>
                         <h4 className="font-semibold mb-2 flex items-center gap-2"><ImageIcon className="h-5 w-5" /> Evidencia</h4>
                         <div className="flex gap-2 overflow-x-auto">
                            {report.imagenes.map((img, i) => <Image key={i} src={img} alt={`Evidencia ${i}`} width={150} height={100} className="rounded-md object-cover" data-ai-hint="elevator maintenance" />)}
                         </div>
                     </div>
                )}
                 <Separator />

                <div className="space-y-4">
                    {tecnico && (report.firmaTecnico || report.tecnicoFacialValidation) && (
                        report.firmaTecnico 
                        ? <SignatureDisplayCard signatureData={report.firmaTecnico} signerName={tecnico.nombre} role="Técnico" />
                        : <FacialValidationDisplayCard validationData={report.tecnicoFacialValidation!} signerName={tecnico.nombre} role="Técnico" />
                    )}
                    
                    {clienteUser && (report.firmaCliente || report.clienteFacialValidation) && (
                        report.firmaCliente
                        ? <SignatureDisplayCard signatureData={report.firmaCliente} signerName={clienteUser.nombre} role="Cliente" />
                        : <FacialValidationDisplayCard validationData={report.clienteFacialValidation!} signerName={clienteUser.nombre} role="Cliente" />
                    )}
                </div>

                 {report.estado === 'aprobado' && report.estadoFirmaCliente === 'pendiente' && (
                     <div className="space-y-4">
                         <Alert>
                            <ShieldCheck className="h-4 w-4" />
                            <AlertTitle>Firma de Conformidad Requerida</AlertTitle>
                            <AlertDescription>
                                Por favor, revisa el reporte y valida a continuación para confirmar que el servicio se completó satisfactoriamente.
                            </AlertDescription>
                        </Alert>
                         <Tabs defaultValue="signature" className="w-full">
                            <TabsList className="grid w-full grid-cols-2">
                                <TabsTrigger value="signature">Firma Digital</TabsTrigger>
                                <TabsTrigger value="facial">Validación Facial</TabsTrigger>
                            </TabsList>
                            <TabsContent value="signature" className="pt-4">
                                <SignatureCapture title="Firma de conformidad del cliente" onConfirm={handleClientSign} />
                            </TabsContent>
                             <TabsContent value="facial" className="pt-4">
                                <FacialValidationCapture title="Validación facial del cliente" onConfirm={handleClientFacialValidation} />
                            </TabsContent>
                        </Tabs>
                     </div>
                 )}

            </CardContent>
            <CardFooter>
                <Button variant="outline" onClick={handleDownloadPdf}><Download className="mr-2 h-4 w-4" />Descargar PDF</Button>
            </CardFooter>
        </Card>
    );
}
