import { LessonView } from '@/components/dashboard/training/lesson-view';
import { TRAINING_COURSES } from '@/lib/data';
import type { Lesson, TrainingCourse } from '@/lib/types';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function LessonPage({ params }: { params: { courseId: string, lessonId: string } }) {
  const course = TRAINING_COURSES.find(c => c.id === params.courseId);
  const lesson = course?.modules.flatMap(m => m.lessons).find(l => l.id === params.lessonId);

  if (!course || !lesson) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <h1 className="text-2xl font-bold">Lección no encontrada</h1>
        <p className="text-muted-foreground">La lección que buscas no existe.</p>
        <Button asChild className="mt-4">
          <Link href="/dashboard/training">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver a Capacitación
          </Link>
        </Button>
      </div>
    );
  }

  return <LessonView course={course} lesson={lesson} />;
}
