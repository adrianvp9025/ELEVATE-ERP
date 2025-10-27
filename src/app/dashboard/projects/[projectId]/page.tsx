import { ProjectDetailView } from '@/components/dashboard/projects/project-detail-view';
import { PROYECTOS } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function ProjectDetailPage({ params }: { params: { projectId: string } }) {
  const project = PROYECTOS.find(p => p.id === params.projectId);

  if (!project) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h1 className="text-2xl font-bold">Proyecto no encontrado</h1>
            <p className="text-muted-foreground">El proyecto que buscas no existe o ha sido eliminado.</p>
            <Button asChild className="mt-4">
                <Link href="/dashboard/projects">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Volver a Proyectos
                </Link>
            </Button>
        </div>
    )
  }

  return (
    <div>
        <Button asChild variant="outline" size="sm" className="mb-4">
            <Link href="/dashboard/projects">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver a la lista
            </Link>
        </Button>
      <ProjectDetailView project={project} />
    </div>
  );
}
