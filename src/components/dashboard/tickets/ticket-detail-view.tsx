'use client';
import { useState, useEffect } from 'react';
import type { Pqrs, SentimentAnalysis } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { CLIENTES, USUARIOS, EQUIPOS } from '@/lib/data';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { Calendar, User, Wrench, MessageSquare, Bot, FileText, Send, CheckCircle, Sparkles, Loader2, Frown, Smile, Meh, BrainCircuit } from 'lucide-react';
import { ReportHistoryTimeline } from '../reports/report-history-timeline';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { TranslatedText } from '@/components/shared/translated-text';
import { suggestReplyAction } from '@/app/dashboard/tickets/actions';
import type { SuggestTicketReplyOutput } from '@/ai/flows/suggest-ticket-reply';
import { analyzeSentimentAction } from '@/app/dashboard/tickets/actions';
import { Skeleton } from '@/components/ui/skeleton';

interface TicketDetailViewAdminProps {
  ticket: Pqrs;
}

const sentimentIcons: Record<NonNullable<SentimentAnalysis['sentiment']>, React.ElementType> = {
    positivo: Smile,
    negativo: Frown,
    neutro: Meh,
};

const sentimentColors: Record<NonNullable<SentimentAnalysis['sentiment']>, string> = {
    positivo: 'text-green-600',
    negativo: 'text-red-600',
    neutro: 'text-yellow-600',
};


export function TicketDetailViewAdmin({ ticket }: TicketDetailViewAdminProps) {
  const [response, setResponse] = useState('');
  const [suggestedReplies, setSuggestedReplies] = useState<SuggestTicketReplyOutput['suggestedReplies'] | null>(null);
  const [sentimentAnalysis, setSentimentAnalysis] = useState<SentimentAnalysis | null>(ticket.sentimentAnalysis || null);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { toast } = useToast();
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
  
  const cliente = CLIENTES.find(c => c.id === ticket.clienteId);
  const creador = USUARIOS.find(u => u.id === ticket.usuarioId);
  const equipo = ticket.equipoId ? EQUIPOS.find(e => e.id === ticket.equipoId) : null;
  
  const handleGenerateSuggestions = async () => {
    setIsSuggesting(true);
    setSuggestedReplies(null);

    const result = await suggestReplyAction({
        ticketTitle: ticket.titulo,
        ticketDescription: ticket.descripcion,
        customerName: cliente?.nombre || 'Cliente',
        ticketHistory: ticket.historialCambios.map(h => ({ ...h, user: USUARIOS.find(u => u.id === h.usuarioId)?.nombre || 'Sistema' }))
    });

    if (result.error) {
        toast({ variant: 'destructive', title: 'Error de IA', description: result.error });
    } else {
        setSuggestedReplies(result.data?.suggestedReplies || []);
    }
    setIsSuggesting(false);
  }

  const handleAnalyzeSentiment = async () => {
    setIsAnalyzing(true);
    const result = await analyzeSentimentAction({ text: ticket.descripcion });
    if(result.error) {
        toast({ variant: 'destructive', title: 'Error de Análisis', description: result.error });
    } else if (result.data) {
        setSentimentAnalysis(result.data);
    }
    setIsAnalyzing(false);
  };

  const handleSubmitResponse = () => {
    if(!response.trim()){
        toast({ variant: 'destructive', title: 'Error', description: 'La respuesta no puede estar vacía.' });
        return;
    }
    toast({ title: 'Respuesta Enviada', description: 'El cliente ha sido notificado.'});
  }

  // Simulating user preference for demo
  const currentUserLanguage = 'en';

  return (
    <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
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
                        <div className="flex items-start gap-3"><User className="h-5 w-5 mt-1 text-primary" /><div><strong>Cliente:</strong><p>{cliente?.nombre}</p></div></div>
                        <div className="flex items-start gap-3"><User className="h-5 w-5 mt-1 text-primary" /><div><strong>Creado por:</strong><p>{creador?.nombre}</p></div></div>
                        <div className="flex items-start gap-3"><Calendar className="h-5 w-5 mt-1 text-primary" /><div><strong>Tipo:</strong><p className="capitalize">{ticket.tipo}</p></div></div>
                        {equipo && <div className="flex items-start gap-3"><Wrench className="h-5 w-5 mt-1 text-primary" /><div><strong>Equipo:</strong><p>{equipo.nombre}</p></div></div>}
                    </div>
                    <Separator />
                    <div>
                        <h4 className="font-semibold mb-2 flex items-center gap-2"><FileText className="h-5 w-5" /> Descripción del Cliente</h4>
                         <TranslatedText
                            originalText={ticket.descripcion}
                            originalLang="es"
                            targetLang={currentUserLanguage}
                        />
                    </div>

                    <Separator />

                    {ticket.respuestaAdministrador ? (
                        <div>
                            <h4 className="font-semibold mb-2">Respuesta Enviada</h4>
                            <Alert variant="default" className="bg-green-50 border-green-200">
                                <CheckCircle className="h-4 w-4 text-green-600" />
                                <AlertTitle className="text-green-800">Ya respondiste a este ticket</AlertTitle>
                                <AlertDescription className="text-green-700 whitespace-pre-wrap">
                                    {ticket.respuestaAdministrador}
                                </AlertDescription>
                            </Alert>
                        </div>
                    ) : (
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <h4 className="font-semibold">Responder al Cliente</h4>
                                 <Button variant="outline" size="sm" onClick={handleGenerateSuggestions} disabled={isSuggesting}>
                                    {isSuggesting ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Sparkles className="mr-2 h-4 w-4" />}
                                    Sugerir Respuesta (IA)
                                </Button>
                            </div>
                           
                            {isSuggesting && <p className="text-sm text-muted-foreground flex items-center"><Loader2 className="mr-2 h-4 w-4 animate-spin" />Buscando las mejores respuestas...</p>}

                            {suggestedReplies && suggestedReplies.length > 0 && (
                                <div className="space-y-3 my-4">
                                    {suggestedReplies.map((reply, index) => (
                                        <Card key={index} className="bg-muted/40">
                                            <CardHeader className="flex-row items-center justify-between p-3">
                                                <CardTitle className="text-sm flex items-center gap-2"><Bot className="h-4 w-4 text-primary"/> Sugerencia de IA</CardTitle>
                                                <Badge variant="secondary">{reply.tone}</Badge>
                                            </CardHeader>
                                            <CardContent className="p-3 pt-0">
                                                <p className="text-sm text-muted-foreground">{reply.text}</p>
                                            </CardContent>
                                            <CardFooter className="p-3 pt-0">
                                                <Button size="sm" variant="link" className="p-0 h-auto" onClick={() => setResponse(reply.text)}>Usar esta respuesta</Button>
                                            </CardFooter>
                                        </Card>
                                    ))}
                                </div>
                            )}

                            <div className="space-y-2">
                                <Label htmlFor="response">Tu respuesta</Label>
                                <Textarea id="response" value={response} onChange={e => setResponse(e.target.value)} rows={5} placeholder="Escribe una respuesta clara para el cliente..."/>
                            </div>
                            <div className="flex gap-2 mt-4">
                                <Button onClick={handleSubmitResponse}><Send className="mr-2 h-4 w-4" /> Enviar Respuesta</Button>
                                <Button variant="secondary">Marcar como Resuelto y Enviar</Button>
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
         <div className="space-y-6">
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <BrainCircuit className="h-5 w-5"/>
                        Análisis de IA
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    {isAnalyzing && (
                        <div className="flex items-center text-muted-foreground text-sm">
                            <Loader2 className="mr-2 h-4 w-4 animate-spin"/> Analizando...
                        </div>
                    )}
                    {!isAnalyzing && sentimentAnalysis && (
                        <div className="space-y-4">
                            <div>
                                <Label className="text-xs">Sentimiento</Label>
                                <div className={`flex items-center gap-2 font-bold text-lg ${sentimentColors[sentimentAnalysis.sentiment]}`}>
                                    {React.createElement(sentimentIcons[sentimentAnalysis.sentiment], { className: "h-6 w-6" })}
                                    <span className="capitalize">{sentimentAnalysis.sentiment}</span>
                                </div>
                                <p className="text-xs text-muted-foreground italic mt-1">{sentimentAnalysis.reasoning}</p>
                            </div>
                            <div>
                                <Label className="text-xs">Palabras Clave</Label>
                                <div className="flex flex-wrap gap-2 mt-1">
                                    {sentimentAnalysis.keywords.map(kw => <Badge key={kw} variant="secondary">{kw}</Badge>)}
                                </div>
                            </div>
                        </div>
                    )}
                     {!isAnalyzing && !sentimentAnalysis && (
                        <p className="text-sm text-muted-foreground">El análisis de IA no se ha ejecutado para este ticket.</p>
                     )}
                </CardContent>
                <CardFooter>
                    <Button variant="ghost" onClick={handleAnalyzeSentiment} disabled={isAnalyzing} className="w-full">
                        {isAnalyzing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                        {sentimentAnalysis ? 'Volver a Analizar' : 'Analizar Sentimiento'}
                    </Button>
                </CardFooter>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Historial del Ticket</CardTitle>
                </CardHeader>
                <CardContent>
                    <ReportHistoryTimeline history={ticket.historialCambios} />
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
