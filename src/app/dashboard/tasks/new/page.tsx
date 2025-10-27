import { TaskForm } from '@/components/dashboard/tasks/task-form';

export default function NewTaskPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold tracking-tight mb-6">Crear Nueva Tarea Técnica</h1>
      <TaskForm />
    </div>
  );
}
