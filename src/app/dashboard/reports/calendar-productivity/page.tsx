import { ProductivityAnalytics } from "@/components/dashboard/analytics/productivity-analytics";

export default function CalendarProductivityPage() {
  return (
    <div className="flex-1 space-y-4">
      <div className="space-y-1 mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Productividad de Técnicos</h1>
        <p className="text-muted-foreground">
          Analiza el rendimiento y la carga de trabajo de tu equipo técnico basado en los datos del calendario.
        </p>
      </div>
      <ProductivityAnalytics />
    </div>
  );
}
