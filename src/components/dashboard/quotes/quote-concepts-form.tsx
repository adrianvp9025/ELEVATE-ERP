'use client';

import type { ConceptoCotizacion } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHeader, TableHead, TableRow, TableFooter } from '@/components/ui/table';
import { Trash2 } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

interface QuoteConceptsFormProps {
  concepts: ConceptoCotizacion[];
  onConceptsChange: (concepts: ConceptoCotizacion[]) => void;
  currency?: 'COP' | 'USD';
}

export function QuoteConceptsForm({ concepts, onConceptsChange, currency = 'COP' }: QuoteConceptsFormProps) {
  
  const handleAddConcept = () => {
    const newConcept: ConceptoCotizacion = {
      id: `new-${Date.now()}`,
      descripcion: '',
      cantidad: 1,
      valorUnitario: 0,
      subtotal: 0,
    };
    onConceptsChange([...concepts, newConcept]);
  };

  const handleRemoveConcept = (id: string) => {
    onConceptsChange(concepts.filter(c => c.id !== id));
  };

  const handleConceptChange = (id: string, field: keyof ConceptoCotizacion, value: string | number) => {
    const updatedConcepts = concepts.map(c => {
      if (c.id === id) {
        const newConcept = { ...c, [field]: value };
        if (field === 'cantidad' || field === 'valorUnitario') {
            const cantidad = field === 'cantidad' ? Number(value) : newConcept.cantidad;
            const valorUnitario = field === 'valorUnitario' ? Number(value) : newConcept.valorUnitario;
            newConcept.subtotal = cantidad * valorUnitario;
        }
        return newConcept;
      }
      return c;
    });
    onConceptsChange(updatedConcepts);
  };
  
  const total = concepts.reduce((acc, concept) => acc + concept.subtotal, 0);

  return (
    <div className="w-full">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[60%]">Descripción</TableHead>
              <TableHead className="text-right">Cantidad</TableHead>
              <TableHead className="text-right">Valor Unitario</TableHead>
              <TableHead className="text-right">Subtotal</TableHead>
              <TableHead className="w-[50px]"><span className="sr-only">Actions</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {concepts.map((concept, index) => (
              <TableRow key={concept.id}>
                <TableCell>
                  <Input
                    value={concept.descripcion}
                    onChange={(e) => handleConceptChange(concept.id, 'descripcion', e.target.value)}
                    placeholder={`Ítem de servicio #${index + 1}`}
                  />
                </TableCell>
                <TableCell>
                  <Input
                    type="number"
                    value={concept.cantidad}
                    onChange={(e) => handleConceptChange(concept.id, 'cantidad', Number(e.target.value))}
                    className="text-right"
                    min="1"
                  />
                </TableCell>
                <TableCell>
                  <Input
                    type="number"
                    value={concept.valorUnitario}
                    onChange={(e) => handleConceptChange(concept.id, 'valorUnitario', Number(e.target.value))}
                    className="text-right"
                    min="0"
                  />
                </TableCell>
                <TableCell className="text-right font-medium">
                  {formatCurrency(concept.subtotal, currency)}
                </TableCell>
                <TableCell>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => handleRemoveConcept(concept.id)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
                <TableCell colSpan={4} className="text-right text-lg font-bold">Total</TableCell>
                <TableCell colSpan={2} className="text-left text-lg font-bold">{formatCurrency(total, currency)}</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </div>
      <Button type="button" variant="outline" size="sm" onClick={handleAddConcept} className="mt-4">
        Añadir concepto
      </Button>
    </div>
  );
}
