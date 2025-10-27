import { QuizView } from '@/components/dashboard/training/quiz-view';
import { TRAINING_COURSES } from '@/lib/data';
import type { TrainingCourse } from '@/lib/types';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function QuizPage({ params }: { params: { courseId: string } }) {
  const course = TRAINING_COURSES.find(c => c.id === params.courseId);
  const quiz = course?.quiz;

  if (!course || !quiz) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <h1 className="text-2xl font-bold">Evaluación no encontrada</h1>
        <p className="text-muted-foreground">La evaluación para este curso no existe.</p>
        <Button asChild className="mt-4">
          <Link href={`/dashboard/training/courses/${params.courseId}`}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver al Curso
          </Link>
        </Button>
      </div>
    );
  }

  return <QuizView course={course} quiz={quiz} />;
}
