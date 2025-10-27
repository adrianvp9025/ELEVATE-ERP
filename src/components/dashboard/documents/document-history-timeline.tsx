
import type { HistorialCambio } from '@/lib/types';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { CheckCircle, XCircle, Send, FilePlus, MessageSquare, Pencil } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

interface DocumentHistoryTimelineProps {
  history: HistorialCambio[];
}

export function DocumentHistoryTimeline({ history }: DocumentHistoryTimelineProps) {
  const empresaId = getCurrentEmpresaId();
  const { USUARIOS } = getCompanyData(empresaId);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const getIcon = (action: string) => {
    const lowerCaseAction = action.toLowerCase();
    if (lowerCaseAction.includes('aprobado') || lowerCaseAction.includes('firmado')) return <CheckCircle className="h-5 w-5 text-green-500" />;
    if (lowerCaseAction.includes('rechazado')) return <XCircle className="h-5 w-5 text-red-500" />;
    if (lowerCaseAction.includes('enviada')) return <Send className="h-5 w-5 text-blue-500" />;
    if (lowerCaseAction.includes('creado')) return <FilePlus className="h-5 w-5 text-gray-500" />;
    if (lowerCaseAction.includes('editada')) return <Pencil className="h-5 w-5 text-yellow-500" />;
    return <FilePlus className="h-5 w-5 text-gray-500" />;
  };

  const getUserName = (userId: string) => {
    return USUARIOS.find(u => u.id === userId)?.nombre || 'Sistema';
  };

  return (
    <div className="relative pl-6">
      <div className="absolute left-0 top-0 h-full w-0.5 bg-border -translate-x-1/2 ml-3"></div>
      <div className="space-y-8">
        {history.map((item, index) => (
          <div key={index} className="relative flex items-start">
            <div className="absolute left-0 top-1 h-6 w-6 bg-background rounded-full flex items-center justify-center -translate-x-1/2">
                <div className="h-6 w-6 bg-background rounded-full flex items-center justify-center ring-4 ring-background">
                    {getIcon(item.accion)}
                </div>
            </div>
            <div className="pl-8 flex-1">
              <p className="text-sm font-semibold">{item.accion}</p>
              <p className="text-xs text-muted-foreground">
                {getUserName(item.usuarioId)}
              </p>
               <p className="text-xs text-muted-foreground">
                {isClient ? format(parseISO(item.fecha), "PPPp", { locale: es }) : <Skeleton className="h-3 w-32" />}
              </p>
              {item.comentario && (
                <Card className="mt-2 bg-muted/50">
                  <CardContent className="p-3">
                    <div className="flex items-start gap-2">
                      <MessageSquare className="h-4 w-4 mt-0.5 text-muted-foreground" />
                      <p className="text-xs text-foreground italic">"{item.comentario}"</p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
