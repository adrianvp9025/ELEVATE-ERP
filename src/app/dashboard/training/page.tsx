import { TrainingDashboard } from '@/components/dashboard/training/training-dashboard';

export default function TrainingPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1 mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Capacitación y Desarrollo</h1>
        <p className="text-muted-foreground">
          Encuentra cursos, completa evaluaciones y obtén certificaciones para mejorar tus habilidades en Elevate ERP.
        </p>
      </div>
      <TrainingDashboard />
    </div>
  );
}
