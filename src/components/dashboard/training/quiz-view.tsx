'use client';
import { useState } from 'react';
import type { TrainingCourse, Quiz, Question } from '@/lib/types';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, CheckCircle, Lightbulb, Loader2 } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';

interface QuizViewProps {
  course: TrainingCourse;
  quiz: Quiz;
}

type Answers = Record<string, string>;

export function QuizView({ course, quiz }: QuizViewProps) {
  const [answers, setAnswers] = useState<Answers>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);
  const { toast } = useToast();

  const handleAnswerChange = (questionId: string, value: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (Object.keys(answers).length !== quiz.questions.length) {
        toast({
            variant: 'destructive',
            title: 'Respuestas incompletas',
            description: 'Por favor, responde todas las preguntas antes de enviar.',
        });
        return;
    }
    
    setIsSubmitting(true);
    // Simulate grading
    setTimeout(() => {
        let correctAnswers = 0;
        quiz.questions.forEach(q => {
            if(answers[q.id] === q.correctAnswer) {
                correctAnswers++;
            }
        });
        const finalScore = Math.round((correctAnswers / quiz.questions.length) * 100);
        setScore(finalScore);
        setShowResults(true);
        setIsSubmitting(false);

        if (finalScore >= quiz.passingScore) {
             toast({
                title: '¡Felicidades!',
                description: `Has aprobado la evaluación con un ${finalScore}%.`,
            });
        } else {
            toast({
                variant: 'destructive',
                title: 'Evaluación no superada',
                description: `Tu puntaje fue ${finalScore}%. Necesitas un ${quiz.passingScore}% para aprobar.`,
            });
        }
    }, 1500);
  };
  
  if (showResults) {
    return (
        <div className="max-w-2xl mx-auto text-center space-y-6">
            <h1 className="text-3xl font-bold">Resultados de la Evaluación</h1>
            <p className="text-muted-foreground">Curso: {course.title}</p>
            <Card>
                <CardContent className="p-6">
                    <p className="text-lg">Tu puntaje final es:</p>
                    <p className={`text-6xl font-bold ${score >= quiz.passingScore ? 'text-green-500' : 'text-destructive'}`}>
                        {score}%
                    </p>
                    <p className="text-muted-foreground mt-2">Puntaje mínimo para aprobar: {quiz.passingScore}%</p>
                </CardContent>
            </Card>
            {score >= quiz.passingScore ? (
                <Alert variant="default" className="bg-green-50 border-green-200">
                    <CheckCircle className="h-4 w-4 !text-green-600" />
                    <AlertTitle>¡Curso Completado!</AlertTitle>
                    <AlertDescription>Has superado la evaluación. Tu certificación está lista para ser descargada.</AlertDescription>
                </Alert>
            ) : (
                 <Alert variant="destructive">
                    <Lightbulb className="h-4 w-4" />
                    <AlertTitle>Inténtalo de Nuevo</AlertTitle>
                    <AlertDescription>Te recomendamos repasar los módulos del curso antes de volver a intentar la evaluación.</AlertDescription>
                </Alert>
            )}
             <div className="flex gap-4 justify-center">
                <Button variant="outline" onClick={() => { setShowResults(false); setAnswers({}) }}>Reintentar Evaluación</Button>
                <Button asChild>
                    <Link href={`/dashboard/training`}>Volver a Capacitación</Link>
                </Button>
            </div>
        </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
      <div className="space-y-1">
        <Button asChild variant="outline" size="sm" className="mb-4">
            <Link href={`/dashboard/training/courses/${course.id}`}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver al curso
            </Link>
        </Button>
        <h1 className="text-3xl font-bold">Evaluación: {course.title}</h1>
        <p className="text-muted-foreground">Responde todas las preguntas para completar el curso.</p>
      </div>
      
      {quiz.questions.map((question, index) => (
        <Card key={question.id}>
          <CardHeader>
            <CardTitle>Pregunta {index + 1}</CardTitle>
            <CardDescription>{question.text}</CardDescription>
          </CardHeader>
          <CardContent>
            <RadioGroup onValueChange={(value) => handleAnswerChange(question.id, value)} value={answers[question.id] || ''}>
                {question.options.map((option, i) => (
                    <div key={i} className="flex items-center space-x-2">
                        <RadioGroupItem value={option} id={`${question.id}-${i}`} />
                        <Label htmlFor={`${question.id}-${i}`} className="font-normal">{option}</Label>
                    </div>
                ))}
            </RadioGroup>
          </CardContent>
        </Card>
      ))}

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <CheckCircle className="mr-2 h-4 w-4" />}
        {isSubmitting ? 'Calificando...' : 'Finalizar y Ver Resultados'}
      </Button>
    </form>
  );
}
