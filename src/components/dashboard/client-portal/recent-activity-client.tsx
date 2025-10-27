import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { FileText, FileBarChart2, MessageSquareWarning } from 'lucide-react';

const activities = [
    { type: 'Reporte Técnico', action: 'Nuevo reporte de mantenimiento para Equipo #EQ-001', time: 'hace 2d', icon: <FileText/> },
    { type: 'Cotización', action: 'Has aprobado la cotización #COT-001', time: 'hace 5d', icon: <FileBarChart2/> },
    { type: 'Ticket (PQRS)', action: 'Tu ticket #PQRS-1 ha sido actualizado a "En Progreso"', time: 'hace 1h', icon: <MessageSquareWarning/> },
    { type: 'Cotización', action: 'Recibiste una nueva cotización: #COT-002', time: 'hace 15m', icon: <FileBarChart2/> },
]

export function RecentActivityClient() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center">
        <div className="grid gap-2">
            <CardTitle>Actividad Reciente</CardTitle>
            <CardDescription>
                Un resumen de las últimas acciones en tu portal.
            </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableBody>
            {activities.map((activity, index) => (
              <TableRow key={index}>
                <TableCell>
                  <div className="flex items-center gap-4">
                    <Avatar className="h-9 w-9 bg-primary/10 text-primary">
                        <AvatarFallback>{activity.icon}</AvatarFallback>
                    </Avatar>
                    <div className="grid gap-1">
                      <p className="text-sm font-medium leading-none">{activity.type}</p>
                      <p className="text-sm text-muted-foreground">{activity.action}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-right text-muted-foreground">{activity.time}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
