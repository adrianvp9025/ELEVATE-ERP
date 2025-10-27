
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { MoreHorizontal } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '../ui/separator';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import type { MyTask } from '@/lib/types';


export function MyTasks() {
    const getPriorityBadge = (priority: MyTask['priority']): "default" | "secondary" | "destructive" | "outline" => {
        switch (priority) {
            case 'Alta':
                return 'destructive'
            case 'Media':
                return 'secondary'
            case 'Baja':
            default:
                return 'outline'
        }
    }
    
    const empresaId = getCurrentEmpresaId();
    const { MY_TASKS_DATA } = getCompanyData(empresaId);
    const tasks = MY_TASKS_DATA;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Mis Tareas</CardTitle>
        <CardDescription>
          Tus tareas asignadas y acciones pendientes.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
            {tasks.map((task, index) => (
                <div key={task.id}>
                    <div className="flex items-start gap-4 py-2">
                        <Checkbox id={task.id} className="mt-1" />
                        <div className="flex-1">
                            <label htmlFor={task.id} className="text-sm font-medium leading-none hover:cursor-pointer">{task.title}</label>
                            <div className="flex items-center gap-2 mt-1">
                                <Badge variant={getPriorityBadge(task.priority)}>{task.priority}</Badge>
                                <p className="text-xs text-muted-foreground">{task.dueDate}</p>
                            </div>
                        </div>
                        <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Más opciones</span>
                        </Button>
                    </div>
                    {index < tasks.length - 1 && <Separator />}
                </div>
            ))}
        </div>
      </CardContent>
    </Card>
  );
}
