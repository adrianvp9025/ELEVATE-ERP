'use client';

import { useState } from 'react';
import { askAssistantAction } from '@/app/dashboard/client-portal/tickets/actions';
import type { FaqAssistantOutput } from '@/ai/flows/faq-assistant';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Bot, Loader2, Sparkles, ThumbsUp, ThumbsDown } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export function FaqAssistant() {
  const [question, setQuestion] = useState('');
  const [response, setResponse] = useState<FaqAssistantOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<'useful' | 'not_useful' | null>(null);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setResponse(null);
    setFeedback(null);
    const result = await askAssistantAction({ question });
    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Error del Asistente',
        description: result.error,
      });
    } else {
      setResponse(result.data || null);
    }
    setIsLoading(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Asistente Virtual</CardTitle>
        <CardDescription>
          ¿Tienes una pregunta? Escríbela aquí y nuestro asistente con IA intentará resolverla al instante.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Ej: ¿Cómo puedo ver el historial de mantenimiento de mi ascensor?"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            rows={4}
            disabled={isLoading}
          />
           <Button type="submit" disabled={isLoading || !question.trim()}>
            {isLoading ? (
              <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Consultando...</>
            ) : (
              <><Sparkles className="mr-2 h-4 w-4" /> Preguntar al Asistente</>
            )}
          </Button>
        </CardContent>
      </form>
      
      {(isLoading || response) && (
        <CardFooter className="flex-col items-start space-y-4">
            {isLoading && <p className="text-sm text-muted-foreground flex items-center"><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Buscando la mejor respuesta...</p>}

            {response && (
                 <Alert variant="default" className="bg-background">
                    <Bot className="h-4 w-4" />
                    <AlertTitle className="font-semibold">Respuesta del Asistente</AlertTitle>
                    <AlertDescription className="prose prose-sm dark:prose-invert max-w-none">
                        <p>{response.answer}</p>
                        {response.sources && response.sources.length > 0 && (
                             <Accordion type="single" collapsible className="w-full mt-4">
                                <AccordionItem value="sources">
                                    <AccordionTrigger>Ver fuentes consultadas</AccordionTrigger>
                                    <AccordionContent>
                                        <ul className="list-disc pl-5 space-y-2">
                                            {response.sources.map((source, index) => (
                                                <li key={index} className="text-xs">
                                                    <strong>{source.pregunta}</strong>: {source.respuesta}
                                                </li>
                                            ))}
                                        </ul>
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>
                        )}
                    </AlertDescription>
                    <div className="flex items-center gap-4 mt-4 pt-4 border-t">
                        <p className="text-sm font-medium">¿Te fue útil esta respuesta?</p>
                        <div className="flex gap-2">
                             <Button variant={feedback === 'useful' ? 'default' : 'outline'} size="sm" onClick={() => setFeedback('useful')}><ThumbsUp className="mr-2 h-4 w-4" /> Sí</Button>
                             <Button variant={feedback === 'not_useful' ? 'destructive' : 'outline'} size="sm" onClick={() => setFeedback('not_useful')}><ThumbsDown className="mr-2 h-4 w-4" /> No</Button>
                        </div>
                    </div>
                     {feedback === 'not_useful' && (
                        <p className="text-sm text-muted-foreground mt-2">
                            Lamentamos no haber sido de ayuda. Puedes ir a la pestaña "Crear Nuevo Ticket" para que un humano te asista.
                        </p>
                    )}
                     {feedback === 'useful' && (
                        <p className="text-sm text-primary mt-2">
                            ¡Genial! Nos alegra haberte ayudado.
                        </p>
                    )}
                </Alert>
            )}
        </CardFooter>
      )}
    </Card>
  );
}
