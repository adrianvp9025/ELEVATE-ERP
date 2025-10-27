'use client';
import type { TrainingCourse, CourseModule, Lesson } from '@/lib/types';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, PlayCircle, CheckCircle, Lock, ClipboardCheck, GraduationCap } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Progress } from '@/components/ui/progress';

interface CourseDetailViewProps {
  course: TrainingCourse;
}

export function CourseDetailView({ course }: CourseDetailViewProps) {
    // Simulated progress
    const completedLessons = 3;
    const totalLessons = course.modules.reduce((acc, mod) => acc + mod.lessons.length, 0);
    const progress = Math.round((completedLessons / totalLessons) * 100);
    
    const getIconForLesson = (lesson: Lesson) => {
        // Simulation logic
        if (lesson.id === 'l-1-1' || lesson.id === 'l-1-2' || lesson.id === 'l-2-1') return <CheckCircle className="h-5 w-5 text-green-500" />;
        if (lesson.id === 'l-1-3') return <PlayCircle className="h-5 w-5 text-blue-500" />;
        return <Lock className="h-5 w-5 text-muted-foreground" />;
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <Button asChild variant="outline" size="sm">
                <Link href="/dashboard/training">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Volver al listado de cursos
                </Link>
            </Button>
            
            <Card>
                <CardHeader>
                    <Badge variant="secondary" className="w-fit mb-2">{course.targetRole.map(r => r.charAt(0).toUpperCase() + r.slice(1)).join(', ')}</Badge>
                    <CardTitle className="text-3xl">{course.title}</CardTitle>
                    <CardDescription>{course.description}</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex justify-between mb-1">
                        <span className="text-muted-foreground">Progreso del Curso</span>
                        <span className="font-semibold">{progress}%</span>
                    </div>
                    <Progress value={progress} className="h-3" />
                </CardContent>
            </Card>

            <Accordion type="multiple" defaultValue={course.modules.map(m => m.id)} className="w-full">
                {course.modules.map((module) => (
                    <AccordionItem key={module.id} value={module.id}>
                        <AccordionTrigger className="text-lg font-semibold">{module.title}</AccordionTrigger>
                        <AccordionContent>
                            <ul className="space-y-3 p-2">
                                {module.lessons.map(lesson => (
                                    <li key={lesson.id}>
                                        <Link href={`/dashboard/training/courses/${course.id}/lessons/${lesson.id}`} className="flex justify-between items-center p-3 rounded-lg hover:bg-muted/50 transition-colors">
                                             <div className="flex items-center gap-4">
                                                {getIconForLesson(lesson)}
                                                <div>
                                                    <p className="font-medium">{lesson.title}</p>
                                                    <p className="text-sm text-muted-foreground">{lesson.type === 'video' ? 'Video' : 'Lectura'} - {lesson.durationMinutes} min</p>
                                                </div>
                                             </div>
                                             <PlayCircle className="h-6 w-6 text-primary opacity-0 group-hover:opacity-100" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
            
            <Card className="bg-primary/10 border-primary/20">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><ClipboardCheck/> Evaluación Final</CardTitle>
                    <CardDescription>Demuestra tus conocimientos para obtener la certificación.</CardDescription>
                </CardHeader>
                <CardFooter>
                     <Button asChild>
                        <Link href={`/dashboard/training/courses/${course.id}/quiz`}>
                            <GraduationCap className="mr-2 h-4 w-4"/>
                            Iniciar Evaluación
                        </Link>
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}
