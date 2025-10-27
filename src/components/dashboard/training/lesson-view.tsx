'use client';
import type { Lesson, TrainingCourse } from '@/lib/types';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { AspectRatio } from '@/components/ui/aspect-ratio';

interface LessonViewProps {
  course: TrainingCourse;
  lesson: Lesson;
}

export function LessonView({ course, lesson }: LessonViewProps) {
  
  const allLessons = course.modules.flatMap(m => m.lessons);
  const currentIndex = allLessons.findIndex(l => l.id === lesson.id);
  const nextLesson = currentIndex !== -1 && currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
         <Button asChild variant="outline" size="sm">
            <Link href={`/dashboard/training/courses/${course.id}`}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver al curso: {course.title}
            </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
            <CardTitle className="text-3xl">{lesson.title}</CardTitle>
            <CardDescription>Módulo: {course.modules.find(m => m.lessons.some(l => l.id === lesson.id))?.title}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            {lesson.type === 'video' && (
                <AspectRatio ratio={16 / 9} className="bg-muted rounded-lg overflow-hidden">
                    <iframe 
                        src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" // Placeholder video
                        title="YouTube video player"
                        frameBorder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full"
                    ></iframe>
                </AspectRatio>
            )}

            <div className="prose prose-sm lg:prose-base dark:prose-invert max-w-none">
                <h4>Descripción de la lección</h4>
                <p>Este es un texto de ejemplo para la lección. En una implementación real, este contenido vendría de un CMS o directamente de la base de datos. El contenido puede incluir texto formateado, listas, enlaces y más.</p>
                <ul>
                    <li>Punto clave número uno.</li>
                    <li>Punto clave número dos con más detalles.</li>
                    <li>Tercer punto importante a considerar.</li>
                </ul>
                <p>Asegúrate de entender completamente los conceptos presentados antes de continuar con la siguiente lección o la evaluación final.</p>
            </div>
        </CardContent>
         <CardFooter className="flex justify-between">
            <Button variant="secondary">
                <CheckCircle className="mr-2 h-4 w-4"/>
                Marcar como completada
            </Button>
            {nextLesson ? (
                 <Button asChild>
                    <Link href={`/dashboard/training/courses/${course.id}/lessons/${nextLesson.id}`}>
                       Siguiente lección <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            ) : (
                 <Button asChild>
                    <Link href={`/dashboard/training/courses/${course.id}/quiz`}>
                       Ir a la Evaluación Final <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            )}
        </CardFooter>
      </Card>
    </div>
  );
}
