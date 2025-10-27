'use client';

import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { summarizeReportAction } from '@/app/dashboard/actions';
import { Wand2, Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';

export function ReportSummarizer() {
  const [report, setReport] = useState('');
  const [summary, setSummary] = useState('');
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSummary('');

    if (!report.trim()) {
       toast({
        variant: "destructive",
        title: "Error",
        description: "Por favor, ingresa un informe técnico para resumir.",
      });
      return;
    }

    startTransition(async () => {
      const result = await summarizeReportAction({ report });
      if (result.error) {
        toast({
            variant: "destructive",
            title: "Falló la Generación de Resumen",
            description: result.error,
        });
      } else {
        setSummary(result.summary || '');
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Textarea
        placeholder="Pega el informe técnico completo aquí... Por ejemplo: 'El técnico realizó el mantenimiento de rutina en la unidad de ascensor 3. Reemplazó los rodillos de las puertas desgastados y lubricó los rieles guía. La verificación del sistema indica que todas las características de seguridad están operativas. Se notificó al cliente sobre el trabajo completado.'"
        value={report}
        onChange={(e) => setReport(e.target.value)}
        rows={6}
        className="bg-background"
      />
      <Button type="submit" disabled={isPending || !report} className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
        {isPending ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Resumiendo...
          </>
        ) : (
          <>
            <Wand2 className="mr-2 h-4 w-4" />
            Generar Resumen
          </>
        )}
      </Button>

      {summary && (
        <Alert variant="default" className="bg-primary/5 border-primary/20">
           <Wand2 className="h-4 w-4 !text-primary" />
          <AlertTitle className="text-primary font-semibold">Resumen para el Cliente</AlertTitle>
          <AlertDescription className="text-foreground">
            {summary}
          </AlertDescription>
        </Alert>
      )}
    </form>
  );
}
