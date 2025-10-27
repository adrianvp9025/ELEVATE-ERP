import { CalendarView } from "@/components/dashboard/calendar/calendar-view";

export default function CalendarPage() {
  return (
    <div className="flex-1 space-y-4">
      <div className="space-y-1 mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Calendario de Programación</h1>
        <p className="text-muted-foreground">
          Visualiza, filtra y gestiona tareas, proyectos y mantenimientos programados.
        </p>
      </div>
      <CalendarView />
    </div>
  );
}
