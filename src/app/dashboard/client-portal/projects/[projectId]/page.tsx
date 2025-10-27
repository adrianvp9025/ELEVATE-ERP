import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { ProjectDetailViewClient } from '@/components/dashboard/client-portal/project-detail-view-client';

export default function ClientProjectDetailPage({ params }: { params: { projectId: string } }) {
  const empresaId = getCurrentEmpresaId();
  const { PROYECTOS } = getCompanyData(empresaId);
  const project = PROYECTOS.find(p => p.id === params.projectId);

  if (!project) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h1 className="text-2xl font-bold">Proyecto no encontrado</h1>
            <p className="text-muted-foreground">El proyecto que buscas no existe o ha sido eliminado.</p>
            <Button asChild className="mt-4">
                <Link href="/dashboard/client-portal/projects">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Volver a Mis Proyectos
                </Link>
            </Button>
        </div>
    )
  }

  return (
    <div className="space-y-6">
        <Button asChild variant="outline" size="sm">
            <Link href="/dashboard/client-portal/projects">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver a la lista
            </Link>
        </Button>
      <ProjectDetailViewClient project={project} />
    </div>
  );
}
