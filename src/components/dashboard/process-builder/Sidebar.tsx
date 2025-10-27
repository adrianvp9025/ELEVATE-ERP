'use client';
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Workflow } from "lucide-react";

interface SidebarProps {
  addStage: () => void;
}

export function Sidebar({ addStage }: SidebarProps) {
  return (
    <aside className="w-64 bg-background border-r p-4 flex flex-col gap-4">
      <h2 className="text-lg font-semibold">Herramientas</h2>
      <Card>
        <CardHeader className="p-4">
          <CardTitle className="text-base">Nodos de Proceso</CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <Button
            variant="outline"
            className="w-full justify-start gap-2"
            onClick={addStage}
          >
            <div className="border rounded p-1">
              <Workflow className="h-5 w-5" />
            </div>
            Añadir Etapa
          </Button>
        </CardContent>
      </Card>
      {/* Future draggable elements can be added here */}
    </aside>
  );
}
