'use client';
import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import type { DynamicProcessTemplate, DynamicProcessInstance, DynamicProcessStatus } from '@/lib/types';
import { PlusCircle, Workflow, Settings, Eye, Edit, List, LayoutTemplate, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { ProcessSummaryCards } from './process-summary-cards';
import { Skeleton } from '@/components/ui/skeleton';

function TemplateList({ templates }: { templates: DynamicProcessTemplate[] }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Plantillas de Procesos</CardTitle>
                <CardDescription>
                    Estos son los flujos de trabajo predefinidos (incluidas auditorías). Puedes editarlos o crear nuevos para estandarizar las operaciones.
                </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {templates.map(template => (
                    <Card key={template.id} className="flex flex-col">
                        <CardHeader>
                            <CardTitle className="flex items-start gap-3">
                                <Workflow className="h-6 w-6 text-primary mt-1" />
                                {template.name}
                            </CardTitle>
                            <CardDescription>{template.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <div className="flex flex-wrap gap-2">
                                {template.appliesTo.map(area => (
                                    <Badge key={area} variant="secondary" className="capitalize">{area}</Badge>
                                ))}
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-between gap-2">
                            <Button variant="outline" size="sm" asChild>
                                <Link href={`/dashboard/process-builder/${template.id}`}>
                                    <Edit className="mr-2 h-4 w-4"/>Editar Diseño
                                </Link>
                            </Button>
                            <Button size="sm"><Eye className="mr-2 h-4 w-4"/>Ver Instancias</Button>
                        </CardFooter>
                    </Card>
                ))}
            </CardContent>
        </Card>
    )
}

function InstanceList({ instances, templates }: { instances: DynamicProcessInstance[], templates: Record<string, DynamicProcessTemplate> }) {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);
    
    const getStatusBadgeVariant = (status: DynamicProcessStatus) => {
        switch (status) {
            case 'completado': return 'default';
            case 'en_progreso': case 'en_revision': return 'secondary';
            case 'rechazado': return 'destructive';
            case 'pendiente': default: return 'outline';
        }
    };
    
    // Vista móvil optimizada
    const renderMobileView = () => (
         <div className="grid gap-4 md:hidden">
            {instances.length > 0 ? (
                instances.map(instance => (
                    <Link key={instance.id} href={`/dashboard/processes/instance/${instance.id}`} className="block">
                        <Card className="hover:bg-muted/50 transition-colors">
                            <CardContent className="p-4 space-y-2">
                                <div className="flex justify-between items-start">
                                    <span className="font-semibold text-sm">{templates[instance.templateId]?.name || instance.templateId}</span>
                                    <Badge variant={getStatusBadgeVariant(instance.estado)} className="capitalize">{instance.estado.replace('_', ' ')}</Badge>
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    Origen: <span className="font-medium capitalize">{instance.origen}</span> <span className="font-mono">{instance.origenId}</span>
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    Iniciado: {isClient ? format(parseISO(instance.fechaInicio), 'd MMM yyyy', { locale: es }) : <Skeleton className="h-3 w-20 inline-block" />}
                                </p>
                            </CardContent>
                        </Card>
                    </Link>
                ))
            ) : (
                    <div className="text-center py-12 text-muted-foreground">
                    No hay instancias de procesos activas.
                </div>
            )}
        </div>
    );
    
    // Vista de escritorio
    const renderDesktopView = () => (
        <div className="rounded-md border hidden md:block">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Instancia ID</TableHead>
                        <TableHead>Plantilla</TableHead>
                        <TableHead>Origen</TableHead>
                        <TableHead className="text-center">Estado</TableHead>
                        <TableHead>Fecha Inicio</TableHead>
                        <TableHead><span className="sr-only">Acciones</span></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {instances.length > 0 ? (
                        instances.map(instance => (
                            <TableRow key={instance.id}>
                                <TableCell className="font-mono text-xs">{instance.id.toUpperCase()}</TableCell>
                                <TableCell>{templates[instance.templateId]?.name || instance.templateId}</TableCell>
                                <TableCell className="font-medium capitalize">{instance.origen}: <span className="font-mono text-xs text-muted-foreground">{instance.origenId}</span></TableCell>
                                <TableCell className="text-center">
                                    <Badge variant={getStatusBadgeVariant(instance.estado)} className="capitalize">{instance.estado.replace('_', ' ')}</Badge>
                                </TableCell>
                                <TableCell>{isClient ? format(parseISO(instance.fechaInicio), 'd MMM yyyy, HH:mm', { locale: es }) : <Skeleton className="h-4 w-32" />}</TableCell>
                                <TableCell className="text-right">
                                    <Button asChild variant="ghost" size="sm">
                                        <Link href={`/dashboard/processes/instance/${instance.id}`}>
                                            Ver <ArrowRight className="ml-2 h-4 w-4" />
                                        </Link>
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                                No hay instancias de procesos activas.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </div>
    );


    return (
        <Card>
            <CardHeader>
                <CardTitle>Historial de Procesos y Auditorías</CardTitle>
                <CardDescription>
                    Supervisa todos los flujos de trabajo, auditorías y checklists que están en ejecución o han sido completados.
                </CardDescription>
            </CardHeader>
            <CardContent>
                {renderMobileView()}
                {renderDesktopView()}
            </CardContent>
        </Card>
    )
}


export function ProcessesDashboard() {
    const empresaId = getCurrentEmpresaId();
    const { PLANTILLAS_PROCESOS, DYNAMIC_PROCESS_INSTANCES } = getCompanyData(empresaId);
    const templates = Object.values(PLANTILLAS_PROCESOS || {});
    
    return (
        <div className="space-y-6">
            <ProcessSummaryCards />
            <Tabs defaultValue="instances">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                                <TabsList>
                                <TabsTrigger value="instances"><List className="mr-2 h-4 w-4"/>Instancias y Auditorías</TabsTrigger>
                                <TabsTrigger value="templates"><LayoutTemplate className="mr-2 h-4 w-4"/>Plantillas de Procesos</TabsTrigger>
                            </TabsList>
                        </div>
                        <Button asChild>
                          <Link href={`/dashboard/process-builder/proc-qc-01`}>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Diseñar Nuevo Proceso
                          </Link>
                        </Button>
                    </div>
                    <TabsContent value="instances">
                        <InstanceList instances={DYNAMIC_PROCESS_INSTANCES} templates={PLANTILLAS_PROCESOS} />
                    </TabsContent>
                    <TabsContent value="templates">
                        <TemplateList templates={templates} />
                    </TabsContent>
            </Tabs>
        </div>
    );
}
