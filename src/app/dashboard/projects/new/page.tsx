import { ProjectForm } from '@/components/dashboard/projects/project-form';

export default function NewProjectPage() {
  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold tracking-tight mb-6">Crear Nuevo Proyecto</h1>
      <ProjectForm />
    </div>
  );
}
