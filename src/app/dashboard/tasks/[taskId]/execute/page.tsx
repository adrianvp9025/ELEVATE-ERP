import { TAREAS_TECNICAS } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { TaskExecutionClientView } from '@/components/dashboard/tasks/task-execution-client-view';

export default function ExecuteTaskPage({ params }: { params: { taskId: string } }) {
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
      <TaskExecutionClientView initialTask={task} />
    </div>
  );
}
