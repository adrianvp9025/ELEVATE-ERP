import { TaskList } from "@/components/dashboard/tasks/task-list";

export default function TasksPage() {
  return (
    <div className="flex-1 space-y-4">
      <div className="space-y-1 mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Gestión de Tareas Técnicas</h1>
        <p className="text-muted-foreground">
          Crea, asigna y supervisa todas las tareas técnicas de tu equipo.
        </p>
      </div>
      <TaskList />
    </div>
  );
}
