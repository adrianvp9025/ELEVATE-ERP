'use client';
import { useState, useCallback, useMemo, useEffect } from 'react';
import ReactFlow, {
  Controls,
  Background,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
  useNodesState,
  useEdgesState,
  type Node,
  type Edge,
  type OnNodesChange,
  type OnEdgesChange,
  type OnConnect,
  MarkerType,
} from 'reactflow';
import 'reactflow/dist/style.css';

import { Sidebar } from './Sidebar';
import { ConfigPanel } from './ConfigPanel';
import StageNode from './nodes/StageNode';
import { v4 as uuidv4 } from 'uuid';
import { Button } from '@/components/ui/button';
import { Save, Loader2, Eye } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getAuthUserContext } from '@/lib/auth';
import type { DynamicProcessTemplate, DynamicProcessStage, ProcessTemplateVersion } from '@/lib/types';
import { saveProcessTemplateVersion } from '@/lib/actions/process-templates';

const nodeTypes = {
  stageNode: StageNode,
};

interface ProcessBuilderProps {
  initialTemplate: Omit<DynamicProcessTemplate, 'versiones'> & { id: string };
  initialVersion: ProcessTemplateVersion;
  initialVersionKey: string;
}

export function ProcessBuilder({ initialTemplate, initialVersion, initialVersionKey }: ProcessBuilderProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [templateName, setTemplateName] = useState(initialTemplate.name);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const initialNodes: Node[] = initialVersion.stages.map((stage, index) => ({
      id: stage.id,
      type: 'stageNode',
      position: { x: 250 * index, y: 100 },
      data: { ...stage },
    }));

    const initialEdges: Edge[] = [];
    for (let i = 0; i < initialNodes.length - 1; i++) {
        initialEdges.push({
            id: `e-${initialNodes[i].id}-${initialNodes[i+1].id}`,
            source: initialNodes[i].id,
            target: initialNodes[i+1].id,
            markerEnd: { type: MarkerType.ArrowClosed },
        });
    }

    setNodes(initialNodes);
    setEdges(initialEdges);
  }, [initialVersion, setNodes, setEdges]);


  const onConnect: OnConnect = useCallback((params) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

  const addStage = useCallback(() => {
    const newStageId = uuidv4();
    const newNode: Node<DynamicProcessStage> = {
      id: newStageId,
      type: 'stageNode',
      position: { x: nodes.length * 250, y: 100 },
      data: {
        id: newStageId,
        title: 'Nueva Etapa',
        order: nodes.length,
        steps: [],
      },
    };
    setNodes((nds) => nds.concat(newNode));
  }, [setNodes, nodes]);

  const updateNodeData = useCallback((nodeId: string, data: Partial<DynamicProcessStage>) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === nodeId) {
          return { ...node, data: { ...node.data, ...data } };
        }
        return node;
      })
    );
    // Update selected node state if it's the one being changed
    if (selectedNode && selectedNode.id === nodeId) {
        setSelectedNode(prev => prev ? ({...prev, data: {...prev.data, ...data}}) : null);
    }
  }, [setNodes, selectedNode]);

  const handleSave = async () => {
    setIsSaving(true);
    // A simple way to increment version, e.g., v1 -> v2
    const nextVersionNum = parseInt(initialVersionKey.replace('v', ''), 10) + 1;
    const newVersionKey = `v${nextVersionNum}`;

    const stages: DynamicProcessStage[] = nodes.map((node, index) => ({
      ...node.data,
      order: index, // Re-calculate order based on position or connection for real implementation
    }));

    const newVersionData: ProcessTemplateVersion = { stages };
    
    // This would come from a real auth context
    const authContext = await getAuthUserContext();

    const result = await saveProcessTemplateVersion(
        initialTemplate.id, 
        newVersionKey, 
        newVersionData, 
        authContext.empresaId!
    );

    if (result.success) {
        toast({
            title: 'Plantilla Guardada',
            description: result.message,
        });
    } else {
        toast({
            variant: 'destructive',
            title: 'Error al Guardar',
            description: "No se pudo guardar la nueva versión de la plantilla.",
        });
    }

    setIsSaving(false);
  };


  return (
    <div className="flex h-full w-full">
      <Sidebar addStage={addStage} />
      <div className="flex-grow h-full" style={{ height: '100%' }}>
         <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={(_, node) => setSelectedNode(node)}
          onPaneClick={() => setSelectedNode(null)}
          nodeTypes={nodeTypes}
          fitView
        >
          <Background />
          <Controls />
          <div className="absolute top-2 left-2 z-10 bg-background/80 p-2 rounded-lg shadow-md border">
            <input 
              value={templateName}
              onChange={(e) => setTemplateName(e.target.value)}
              className="text-lg font-bold bg-transparent outline-none"
            />
            <p className="text-xs text-muted-foreground">ID: {initialTemplate.id} | Versión (editando): {initialVersionKey}</p>
          </div>
           <div className="absolute top-2 right-2 z-10 flex gap-2">
            <Button variant="outline"><Eye className="mr-2 h-4 w-4" /> Previsualizar</Button>
            <Button onClick={handleSave} disabled={isSaving}>
              {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Save className="mr-2 h-4 w-4" />}
              Publicar Nueva Versión
            </Button>
          </div>
        </ReactFlow>
      </div>
      <ConfigPanel selectedNode={selectedNode} updateNodeData={updateNodeData} />
    </div>
  );
}
