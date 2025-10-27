import { CourseDetailView } from '@/components/dashboard/training/course-detail-view';
import { TRAINING_COURSES } from '@/lib/data';
import type { TrainingCourse } from '@/lib/types';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function CourseDetailPage({ params }: { params: { courseId: string } }) {
  const course = TRAINING_COURSES.find(c => c.id === params.courseId);

  if (!course) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <h1 className="text-2xl font-bold">Curso no encontrado</h1>
        <p className="text-muted-foreground">El curso que buscas no existe o ha sido eliminado.</p>
        <Button asChild className="mt-4">
          <Link href="/dashboard/training">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver a Capacitación
          </Link>
        </Button>
      </div>
    );
  }

  return <CourseDetailView course={course} />;
}
