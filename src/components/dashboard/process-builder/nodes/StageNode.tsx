'use client';
import { useCallback } from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Check, Workflow, GripVertical, FileText } from 'lucide-react';
import type { DynamicProcessStage } from '@/lib/types';
import { Badge } from '@/components/ui/badge';

function StageNode({ data, isConnectable }: NodeProps<DynamicProcessStage>) {
  
  return (
    <Card className="w-64 border-2 border-primary shadow-lg">
      <Handle
        type="target"
        position={Position.Left}
        isConnectable={isConnectable}
      />
      <CardHeader className="p-3 bg-primary/10">
        <div className="flex items-start gap-2">
            <Workflow className="h-5 w-5 mt-1 text-primary" />
            <div>
                <CardTitle className="text-base">{data.title}</CardTitle>
                <CardDescription className="text-xs">Etapa {data.order}</CardDescription>
            </div>
        </div>
      </CardHeader>
      <CardContent className="p-3 text-sm">
        <p className="font-semibold mb-2 flex items-center gap-2"><FileText className="h-4 w-4"/> Pasos:</p>
        <ul className="space-y-1">
            {data.steps.map(step => (
                <li key={step.id} className="text-xs text-muted-foreground flex items-start gap-1">
                    <Check className="h-3 w-3 mt-0.5 shrink-0" />
                    <span>{step.title} <Badge variant="outline" className="ml-1">{step.responsibleRole}</Badge></span>
                </li>
            ))}
            {data.steps.length === 0 && <p className="text-xs text-muted-foreground">Sin pasos definidos.</p>}
        </ul>
      </CardContent>
       <Handle
        type="source"
        position={Position.Right}
        id="a"
        isConnectable={isConnectable}
      />
    </Card>
  );
}

export default StageNode;
