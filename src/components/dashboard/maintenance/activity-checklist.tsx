'use client'
import { useState } from 'react';
import type { Actividad } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

interface ActivityChecklistProps {
    activities: Actividad[];
}

export function ActivityChecklist({ activities: initialActivities }: ActivityChecklistProps) {
    const [activities, setActivities] = useState(initialActivities);

    const handleToggle = (id: string) => {
        setActivities(prev => 
            prev.map(act => act.id === id ? {...act, realizada: !act.realizada} : act)
        );
    }
    
    return (
        <Card>
            <CardHeader>
                <div className="flex justify-between items-center">
                    <CardTitle>Checklist de Actividades</CardTitle>
                    <Button variant="outline" size="sm">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Añadir Actividad
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {activities.map(activity => (
                        <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg border bg-muted/30">
                            <Checkbox 
                                id={`activity-${activity.id}`} 
                                checked={activity.realizada}
                                onCheckedChange={() => handleToggle(activity.id)}
                                className="mt-1"
                            />
                            <div className="grid gap-1.5 leading-none">
                                <Label htmlFor={`activity-${activity.id}`} className="text-base font-medium cursor-pointer">
                                    {activity.nombre}
                                </Label>
                                <p className="text-sm text-muted-foreground">{activity.descripcion}</p>
                            </div>
                        </div>
                    ))}
                     {activities.length === 0 && (
                        <p className="text-center text-muted-foreground py-4">No hay actividades definidas para esta orden.</p>
                     )}
                </div>
            </CardContent>
        </Card>
    )
}
