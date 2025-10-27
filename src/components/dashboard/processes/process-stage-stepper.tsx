'use client';
import type { DynamicProcessStage } from '@/lib/types';
import { cn } from '@/lib/utils';
import { CheckCircle, Circle, Loader } from 'lucide-react';

interface ProcessStageStepperProps {
  stages: DynamicProcessStage[];
  currentStageOrder: number;
}

export function ProcessStageStepper({ stages, currentStageOrder }: ProcessStageStepperProps) {
  const getStageStatus = (stageOrder: number) => {
    if (stageOrder < currentStageOrder) return 'completed';
    if (stageOrder === currentStageOrder) return 'in_progress';
    return 'pending';
  };

  const statusIcons = {
    completed: <CheckCircle className="h-5 w-5 text-green-500" />,
    in_progress: <Loader className="h-5 w-5 text-blue-500 animate-spin" />,
    pending: <Circle className="h-5 w-5 text-muted-foreground" />,
  };

  return (
    <div className="w-full pt-4">
      <div className="flex items-center">
        {stages.map((stage, index) => {
          const status = getStageStatus(stage.order);
          return (
            <React.Fragment key={stage.id}>
              <div className="flex flex-col items-center">
                <div className={cn("rounded-full h-8 w-8 flex items-center justify-center border-2", {
                  'bg-green-100 border-green-500': status === 'completed',
                  'bg-blue-100 border-blue-500': status === 'in_progress',
                  'bg-muted border-border': status === 'pending',
                })}>
                  {statusIcons[status]}
                </div>
                <p className={cn("text-xs mt-1 text-center", {
                    'font-semibold text-primary': status === 'in_progress',
                    'text-muted-foreground': status !== 'in_progress',
                })}>{stage.title}</p>
              </div>
              {index < stages.length - 1 && (
                <div className={cn("flex-1 h-0.5", {
                    'bg-green-500': status === 'completed',
                    'bg-border': status !== 'completed',
                })} />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
