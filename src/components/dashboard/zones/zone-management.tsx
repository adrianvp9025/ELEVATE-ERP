'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import type { WorkZone } from '@/lib/types';
import { Building2, PlusCircle, User, SlidersHorizontal, Users, HardDrive } from 'lucide-react';
import { ZoneEditDialog } from './zone-edit-dialog';
import { Separator } from '@/components/ui/separator';

export function ZoneManagement() {
  const empresaId = getCurrentEmpresaId();
  const companyData = getCompanyData(empresaId);
  const { MODULOS } = companyData;

  const [zones, setZones] = useState<WorkZone[]>(companyData.ZONAS_DE_TRABAJO);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedZone, setSelectedZone] = useState<WorkZone | null>(null);

  const getAdminName = (adminId?: string) => {
    if (!adminId) return 'No asignado';
    return companyData.USUARIOS.find(u => u.id === adminId)?.nombre || 'Desconocido';
  };
  
  const handleEdit = (zone: WorkZone) => {
    setSelectedZone(zone);
    setIsEditDialogOpen(true);
  };
  
  const handleCreate = () => {
    setSelectedZone(null);
    setIsEditDialogOpen(true);
  }

  const handleSave = (zoneData: WorkZone) => {
    if(selectedZone) { // Editing existing zone
      setZones(zones.map(z => z.id === zoneData.id ? zoneData : z));
    } else { // Creating new zone
      setZones([...zones, { ...zoneData, id: `zona-${Date.now()}` }]);
    }
    setIsEditDialogOpen(false);
    setSelectedZone(null);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle>Zonas y Licencias</CardTitle>
                <CardDescription>
                Crea y edita las zonas de trabajo, y gestiona los módulos y límites de cada licencia.
                </CardDescription>
            </div>
            <Button onClick={handleCreate}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Crear Zona
            </Button>
        </div>
      </CardHeader>
      <CardContent className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {zones.map((zone) => {
          const userUsage = zone.usage && zone.limits ? (zone.usage.users / zone.limits.users) * 100 : 0;
          const storageUsage = zone.usage && zone.limits ? (zone.usage.storageUsedGB / zone.limits.storageGB) * 100 : 0;
          return (
          <Card key={zone.id} className="flex flex-col">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <Building2 className="h-6 w-6 text-primary" />
                  <CardTitle>{zone.nombreZona}</CardTitle>
                </div>
                 <Badge variant={zone.plan === 'avanzado' ? 'default' : 'secondary'} className="capitalize">{zone.plan}</Badge>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground pt-2">
                <User className="h-4 w-4" />
                <span>Admin: {getAdminName(zone.adminZonaId)}</span>
              </div>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
                <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                        <SlidersHorizontal className="h-4 w-4 text-muted-foreground"/>
                        <h4 className="font-semibold">Módulos Activos</h4>
                    </div>
                    <Separator />
                    <div className="flex flex-wrap gap-1 pt-2">
                        {MODULOS.filter(m => zone.modulosActivos[m.id]).map(m => (
                          <Badge key={m.id} variant="outline" className="font-normal">{m.label}</Badge>
                        ))}
                    </div>
                </div>
                <div className="space-y-3 text-sm">
                   <div className="space-y-1">
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><Users className="h-3 w-3" /> Usuarios</span>
                        <span>{zone.usage?.users} / {zone.limits?.users}</span>
                      </div>
                      <Progress value={userUsage} />
                   </div>
                   <div className="space-y-1">
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><HardDrive className="h-3 w-3" /> Almacenamiento</span>
                        <span>{zone.usage?.storageUsedGB.toFixed(1)}GB / {zone.limits?.storageGB}GB</span>
                      </div>
                      <Progress value={storageUsage} />
                   </div>
                </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full" onClick={() => handleEdit(zone)}>Editar Licencia</Button>
            </CardFooter>
          </Card>
        )})}
        {(isEditDialogOpen) && (
            <ZoneEditDialog 
                isOpen={isEditDialogOpen}
                onOpenChange={setIsEditDialogOpen}
                zone={selectedZone}
                onSave={handleSave}
            />
        )}
      </CardContent>
    </Card>
  );
}
