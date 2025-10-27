import { ClientTaskList } from '@/components/dashboard/client-portal/client-task-list';

export default function ClientTasksPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Historial de Tareas Técnicas</h1>
                <p className="text-muted-foreground">Consulta el historial de las tareas de servicio finalizadas en tus equipos.</p>
            </div>
            <ClientTaskList />
        </div>
    );
}
