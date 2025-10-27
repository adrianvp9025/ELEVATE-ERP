'use client';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { ProjectCard } from '@/components/dashboard/projects/project-card';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export function ProjectListClient() {
    const empresaId = getCurrentEmpresaId();
    const { PROYECTOS } = getCompanyData(empresaId);
    // En una app real, el ID del cliente vendría de la sesión de autenticación.
    const clientId = 'cliente-1';
    const clientProjects = PROYECTOS.filter(p => p.clienteId === clientId);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Listado de Proyectos</CardTitle>
                <CardDescription>Aquí puedes ver todos tus proyectos y su estado actual.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                 {clientProjects.length > 0 ? (
                    clientProjects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))
                ) : (
                    <div className="col-span-full text-center py-12 text-muted-foreground">
                        No tienes proyectos activos en este momento.
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
