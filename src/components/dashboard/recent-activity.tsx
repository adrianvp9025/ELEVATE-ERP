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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '../ui/button';

const activities = [
    { name: 'John Doe', type: 'Técnico', action: 'completó mantenimiento en Equipo #1024', status: 'Completado', time: 'hace 15m', avatar: 'https://placehold.co/40x40.png', avatarFallback: 'JD' },
    { name: 'Jane Smith', type: 'Cliente', action: 'envió un nuevo ticket PQRS', status: 'Nuevo', time: 'hace 1h', avatar: 'https://placehold.co/40x40.png', avatarFallback: 'JS' },
    { name: 'Mike Johnson', type: 'Ventas', action: 'envió una nueva cotización a Acme Corp', status: 'Enviado', time: 'hace 3h', avatar: 'https://placehold.co/40x40.png', avatarFallback: 'MJ' },
    { name: 'Admin', type: 'Admin', action: 'aprobó el informe #512', status: 'Aprobado', time: 'hace 5h', avatar: 'https://placehold.co/40x40.png', avatarFallback: 'A' },
    { name: 'Emily White', type: 'Técnico', action: 'inició mantenimiento programado para SkyHigh Towers', status: 'En Progreso', time: 'hace 1d', avatar: 'https://placehold.co/40x40.png', avatarFallback: 'EW' },
]

export function RecentActivity() {
  const getBadgeVariant = (status: string): "default" | "secondary" | "destructive" | "outline" => {
    switch (status) {
        case 'Completado':
            return 'default'
        case 'Aprobado':
            return 'default'
        case 'Enviado':
        case 'En Progreso':
            return 'secondary'
        case 'Nuevo':
            return 'destructive'
        default:
            return 'outline'
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center">
        <div className="grid gap-2">
            <CardTitle>Actividad Reciente</CardTitle>
            <CardDescription>
            Un resumen de las últimas acciones en la plataforma.
            </CardDescription>
        </div>
        <Button asChild size="sm" className="ml-auto gap-1">
            <a href="#">
                Ver Todo
            </a>
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Usuario</TableHead>
              <TableHead>Acción</TableHead>
              <TableHead className="text-right">Hora</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {activities.map((activity, index) => (
              <TableRow key={index}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9">
                      <AvatarImage src={activity.avatar} alt="Avatar" data-ai-hint="person avatar" />
                      <AvatarFallback>{activity.avatarFallback}</AvatarFallback>
                    </Avatar>
                    <div className="grid gap-1">
                      <p className="text-sm font-medium leading-none">{activity.name}</p>
                      <p className="text-sm text-muted-foreground">{activity.type}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                    <div className="flex flex-col">
                        <span>{activity.action}</span>
                        <Badge variant={getBadgeVariant(activity.status)} className="w-fit mt-1">{activity.status}</Badge>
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
