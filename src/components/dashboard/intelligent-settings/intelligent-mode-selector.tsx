'use client';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import type { IntelligentMode } from '@/lib/types';
import { Sparkles, Bot, User } from 'lucide-react';

const modeDetails: Record<IntelligentMode, { label: string; description: string; icon: React.ComponentType<{ className?: string }> }> = {
    manual: {
        icon: User,
        label: "Manual",
        description: "Sin asistencia de IA. Todas las decisiones y acciones son realizadas por el usuario."
    },
    assisted: {
        icon: Bot,
        label: "Asistido por IA",
        description: "El sistema sugiere acciones y predice resultados, pero el usuario debe confirmar cada paso."
    },
    automated: {
        icon: Sparkles,
        label: "Automatizado por IA",
        description: "La IA ejecuta tareas automáticamente bajo reglas predefinidas, con un registro trazable."
    }
};

interface IntelligentModeSelectorProps {
    currentMode: IntelligentMode;
    onModeChange: (newMode: IntelligentMode) => void;
}

export function IntelligentModeSelector({ currentMode, onModeChange }: IntelligentModeSelectorProps) {
    return (
        <RadioGroup
            value={currentMode}
            onValueChange={(value) => onModeChange(value as IntelligentMode)}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
            {(Object.keys(modeDetails) as IntelligentMode[]).map((mode) => {
                const details = modeDetails[mode];
                const Icon = details.icon;
                return (
                    <Label key={mode} htmlFor={`mode-${mode}`} className="flex flex-col items-start p-4 border rounded-lg cursor-pointer has-[:checked]:bg-primary/10 has-[:checked]:border-primary transition-colors">
                        <div className="flex items-center gap-3 w-full">
                            <RadioGroupItem value={mode} id={`mode-${mode}`} />
                            <div className="flex items-center gap-2 font-semibold">
                                <Icon className="h-5 w-5" />
                                <span>{details.label}</span>
                            </div>
                        </div>
                        <p className="mt-2 text-sm font-normal text-muted-foreground pl-7">{details.description}</p>
                    </Label>
                )
            })}
        </RadioGroup>
    );
}
