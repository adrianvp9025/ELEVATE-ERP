'use client';
import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, GraduationCap, Laptop } from 'lucide-react';
import { TRAINING_COURSES, ROLES } from '@/lib/data';
import type { TrainingCourse, UserRole } from '@/lib/types';
import Link from 'next/link';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export function TrainingDashboard() {
  const [roleFilter, setRoleFilter] = useState<UserRole | 'all'>('all');

  const filteredCourses = TRAINING_COURSES.filter(course => 
    roleFilter === 'all' || course.targetRole.includes(roleFilter)
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cursos Asignados</CardTitle>
            <Laptop className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">3 completados, 2 en progreso</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Certificaciones Obtenidas</CardTitle>
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">Vigentes hasta 2025</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <CardTitle>Catálogo de Cursos</CardTitle>
                    <CardDescription>Explora los cursos disponibles para tu rol.</CardDescription>
                </div>
                <div className="w-full sm:w-auto">
                    <Select value={roleFilter} onValueChange={(value) => setRoleFilter(value as UserRole | 'all')}>
                        <SelectTrigger className="w-full sm:w-[200px]">
                            <SelectValue placeholder="Filtrar por rol..." />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Todos los Roles</SelectItem>
                            {ROLES.filter(r => r.value !== 'no_asignado').map(role => (
                                <SelectItem key={role.value} value={role.value}>{role.label}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map(course => (
                <Card key={course.id} className="flex flex-col">
                    <CardHeader>
                        <Badge variant="secondary" className="w-fit mb-2">{course.targetRole.map(r => r.charAt(0).toUpperCase() + r.slice(1)).join(', ')}</Badge>
                        <CardTitle>{course.title}</CardTitle>
                        <CardDescription className="line-clamp-3 h-[60px]">{course.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow">
                        <div className="flex justify-between text-xs text-muted-foreground">
                            <span>Progreso</span>
                            <span>{course.modules.reduce((acc, mod) => acc + mod.lessons.length, 0)} lecciones</span>
                        </div>
                        <Progress value={35} className="mt-1 h-2" />
                    </CardContent>
                    <CardFooter>
                         <Button asChild className="w-full">
                            <Link href={`/dashboard/training/courses/${course.id}`}>
                                Ver Curso <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </CardFooter>
                </Card>
            ))}
             {filteredCourses.length === 0 && (
                <div className="col-span-full text-center py-12 text-muted-foreground">
                    No se encontraron cursos para el rol seleccionado.
                </div>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
