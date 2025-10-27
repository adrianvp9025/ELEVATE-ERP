'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CLIENTES } from '@/lib/data';
import { ArrowLeft, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { QuoteConceptsForm } from './quote-concepts-form';
import type { ConceptoCotizacion } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import { Input } from '@/components/ui/input';

export function QuoteForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [clienteId, setClienteId] = useState('');
  const [comentarios, setComentarios] = useState('');
  const [concepts, setConcepts] = useState<ConceptoCotizacion[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const newTotal = concepts.reduce((acc, concept) => acc + concept.subtotal, 0);
    setTotal(newTotal);
  }, [concepts]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clienteId || concepts.length === 0) {
      toast({
        variant: 'destructive',
        title: 'Campos incompletos',
        description: 'Por favor, selecciona un cliente y añade al menos un concepto.',
      });
      return;
    }
    
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
        toast({
            title: 'Cotización Creada',
            description: 'La cotización ha sido guardada como borrador.',
        });
        router.push('/dashboard/quotes');
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
            <Card>
                <CardHeader>
                <CardTitle>Conceptos de la Cotización</CardTitle>
                <CardDescription>Añade los productos o servicios que se van a cotizar.</CardDescription>
                </CardHeader>
                <CardContent>
                    <QuoteConceptsForm concepts={concepts} onConceptsChange={setConcepts} />
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                <CardTitle>Comentarios Adicionales</CardTitle>
                </CardHeader>
                <CardContent>
                    <Textarea
                    id="comentarios"
                    placeholder="Añade términos, condiciones o notas para el cliente..."
                    value={comentarios}
                    onChange={(e) => setComentarios(e.target.value)}
                    rows={4}
                    />
                </CardContent>
            </Card>
        </div>
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Detalles</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="cliente">Cliente</Label>
                        <Select value={clienteId} onValueChange={setClienteId}>
                        <SelectTrigger id="cliente">
                            <SelectValue placeholder="Selecciona un cliente" />
                        </SelectTrigger>
                        <SelectContent>
                            {CLIENTES.map(cliente => (
                            <SelectItem key={cliente.id} value={cliente.id}>
                                {cliente.nombre}
                            </SelectItem>
                            ))}
                        </SelectContent>
                        </Select>
                    </div>
                     <div className="space-y-2">
                        <Label>Moneda</Label>
                        <Input value="COP - Peso Colombiano" disabled />
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Total</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-3xl font-bold">{formatCurrency(total)}</p>
                </CardContent>
                <CardFooter className="flex-col items-stretch gap-2">
                    <Button type="submit" disabled={isSubmitting}>
                        <Send className="mr-2 h-4 w-4" />
                        {isSubmitting ? 'Guardando...' : 'Guardar y Enviar'}
                    </Button>
                     <Button variant="outline" type="button" onClick={() => router.back()}>
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Cancelar
                    </Button>
                </CardFooter>
            </Card>
        </div>
      </div>
    </form>
  );
}
