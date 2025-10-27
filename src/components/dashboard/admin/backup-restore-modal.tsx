'use client';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ShieldAlert, Users, FolderKanban, Wrench } from 'lucide-react';
import type { Backup, BackupModule } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface BackupRestoreModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  backup: Backup;
}

const ALL_MODULES: { id: BackupModule, label: string, icon: React.ReactNode }[] = [
    { id: 'usuarios', label: 'Usuarios y Roles', icon: <Users/> },
    { id: 'documentos', label: 'Documentos y Firmas', icon: <FolderKanban/> },
    { id: 'reportes', label: 'Reportes Técnicos', icon: <Wrench/> },
];


export function BackupRestoreModal({ isOpen, onOpenChange, backup }: BackupRestoreModalProps) {
  const [selectedModules, setSelectedModules] = useState<BackupModule[]>(['todo']);
  const { toast } = useToast();
  
  const handleRestore = () => {
    toast({
        title: "Restauración Iniciada",
        description: `Se restaurarán los módulos seleccionados desde el backup del ${backup.fecha}.`
    });
    onOpenChange(false);
  };
  
  const handleCheckboxChange = (moduleId: BackupModule, checked: boolean) => {
    if(moduleId === 'todo') {
        setSelectedModules(checked ? ['todo'] : []);
    } else {
        let newSelection: BackupModule[];
        if (checked) {
            newSelection = [...selectedModules.filter(m => m !== 'todo'), moduleId];
        } else {
            newSelection = selectedModules.filter(m => m !== moduleId && m !== 'todo');
        }
        setSelectedModules(newSelection);
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Restaurar Copia de Seguridad</DialogTitle>
          <DialogDescription>
            Selecciona los módulos a restaurar. Esta acción no se puede deshacer.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
             <Alert variant="destructive">
                <ShieldAlert className="h-4 w-4" />
                <AlertTitle>¡Atención!</AlertTitle>
                <AlertDescription>
                    La restauración sobreescribirá los datos actuales de los módulos seleccionados.
                </AlertDescription>
            </Alert>
            <div className="space-y-2">
                <div className="flex items-center space-x-2">
                     <Checkbox 
                        id="todo" 
                        checked={selectedModules.includes('todo')}
                        onCheckedChange={(checked) => handleCheckboxChange('todo', !!checked)}
                     />
                    <Label htmlFor="todo" className="font-bold">Restaurar Todo</Label>
                </div>
                 <div className="pl-6 space-y-2">
                    {ALL_MODULES.map(mod => (
                        <div key={mod.id} className="flex items-center space-x-2">
                            <Checkbox 
                                id={mod.id} 
                                checked={selectedModules.includes('todo') || selectedModules.includes(mod.id)}
                                onCheckedChange={(checked) => handleCheckboxChange(mod.id, !!checked)}
                                disabled={selectedModules.includes('todo')}
                            />
                            <Label htmlFor={mod.id} className="flex items-center gap-2">{mod.icon} {mod.label}</Label>
                        </div>
                    ))}
                </div>
            </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
          <Button variant="destructive" onClick={handleRestore} disabled={selectedModules.length === 0}>Confirmar Restauración</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
