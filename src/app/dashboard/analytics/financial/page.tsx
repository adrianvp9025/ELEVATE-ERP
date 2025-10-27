import { FinancialDashboard } from '@/components/dashboard/analytics/financial-dashboard';

export default function FinancialAnalyticsPage() {
  return (
    <div className="flex-1 space-y-6">
      <div className="space-y-1 mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Análisis Financiero</h1>
        <p className="text-muted-foreground">
          Visualiza los ingresos, costos y rentabilidad de tu operación.
        </p>
      </div>
      <FinancialDashboard />
    </div>
  );
}
