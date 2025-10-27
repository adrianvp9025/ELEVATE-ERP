import { ProjectListClient } from '@/components/dashboard/client-portal/project-list-client';

export default function ClientProjectsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Mis Proyectos</h1>
                <p className="text-muted-foreground">Sigue el avance de tus proyectos de instalación, mantenimiento o modernización.</p>
            </div>
            <ProjectListClient />
        </div>
    );
}
