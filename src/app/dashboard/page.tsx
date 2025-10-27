import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { OverviewCards } from '@/components/dashboard/overview-cards';
import { RecentActivity } from '@/components/dashboard/recent-activity';
import { ReportSummarizer } from '@/components/dashboard/report-summarizer';
import { MyTasks } from '@/components/dashboard/task-list';
import { OverviewChart } from '@/components/dashboard/overview-chart';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-4 md:gap-8">
      <h1 className="text-2xl md:text-3xl font-bold font-headline tracking-tight">
        Resumen General de Operaciones
      </h1>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-2">
          <OverviewCards />
          <div className="grid gap-4 md:grid-cols-2">
            <OverviewChart />
            <Card>
              <CardHeader>
                <CardTitle>Resumidor de Informes con IA</CardTitle>
                <CardDescription>
                  Resume informes técnicos para proporcionar rápidamente información clave a los clientes.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ReportSummarizer />
              </CardContent>
            </Card>
          </div>
          <RecentActivity />
        </div>
        <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-1">
          <MyTasks />
        </div>
      </div>
    </div>
  );
}
