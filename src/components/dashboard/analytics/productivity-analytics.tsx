'use client';
import { USUARIOS, TAREAS_TECNICAS } from '@/lib/data';
import type { User } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Clock, CheckCircle, ListTodo, Undo2 } from 'lucide-react';

interface TechStats {
    user: User;
    totalTasks: number;
    completedTasks: number;
    pendingTasks: number;
    totalReschedules: number;
}

export function ProductivityAnalytics() {
    const technicians = USUARIOS.filter(u => u.rol === 'tecnico');

    const techStats: TechStats[] = technicians.map(tech => {
        const assignedTasks = TAREAS_TECNICAS.filter(t => t.assignedTo === tech.id);
        const completedTasks = assignedTasks.filter(t => t.status === 'finalizada').length;
        const totalReschedules = assignedTasks.reduce((acc, task) => acc + (task.rescheduleCount || 0), 0);

        return {
            user: tech,
            totalTasks: assignedTasks.length,
            completedTasks: completedTasks,
            pendingTasks: assignedTasks.length - completedTasks,
            totalReschedules: totalReschedules,
        };
    });

    const chartData = techStats.map(stat => ({
        name: stat.user.nombre.split(' ')[0],
        Completadas: stat.completedTasks,
        Pendientes: stat.pendingTasks
    }));

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Rendimiento General de Tareas</CardTitle>
                    <CardDescription>Comparativa de tareas completadas vs. pendientes por técnico.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="Completadas" stackId="a" fill="hsl(var(--primary))" />
                            <Bar dataKey="Pendientes" stackId="a" fill="hsl(var(--secondary))" />
                        </BarChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {techStats.map(stat => (
                    <Card key={stat.user.id}>
                        <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                             <Avatar className="h-12 w-12">
                                <AvatarImage src={`https://placehold.co/100x100.png`} alt={stat.user.nombre} data-ai-hint="person avatar" />
                                <AvatarFallback>{stat.user.nombre.slice(0, 2).toUpperCase()}</AvatarFallback>
                            </Avatar>
                            <CardTitle>{stat.user.nombre}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-4">
                            <div className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-2 text-muted-foreground"><ListTodo /> Tareas Totales</div>
                                <div className="font-bold text-lg">{stat.totalTasks}</div>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                               <div className="flex items-center gap-2 text-green-600"><CheckCircle /> Tareas Finalizadas</div>
                                <div className="font-bold text-lg text-green-600">{stat.completedTasks}</div>
                            </div>
                             <div className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-2 text-amber-600"><Clock /> Tareas Pendientes</div>
                                <div className="font-bold text-lg text-amber-600">{stat.pendingTasks}</div>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-2 text-destructive"><Undo2 /> Reprogramaciones</div>
                                <div className="font-bold text-lg text-destructive">{stat.totalReschedules}</div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
