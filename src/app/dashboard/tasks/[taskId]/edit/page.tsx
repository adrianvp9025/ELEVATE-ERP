import { TaskForm } from '@/components/dashboard/tasks/task-form';
import { TAREAS_TECNICAS } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function EditTaskPage({ params }: { params: { taskId: string } }) {
  const task = TAREAS_TECNICAS.find(t => t.id === params.taskId);

  if (!task) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <h1 className="text-2xl font-bold">Tarea no encontrada</h1>
        <p className="text-muted-foreground">La tarea que buscas no existe o ha sido eliminada.</p>
        <Button asChild className="mt-4">
          <Link href="/dashboard/tasks">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver a Tareas
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
       <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Editar Tarea Técnica #{task.id.split('-')[1]}</h1>
         <Button asChild variant="outline" size="sm">
            <Link href="/dashboard/tasks">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver a la lista
            </Link>
        </Button>
       </div>
      <TaskForm task={task} />
    </div>
  );
}
