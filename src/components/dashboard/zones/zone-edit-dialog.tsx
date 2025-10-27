'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import type { WorkZone, ModulosERP, LicensePlanType } from '@/lib/types';

interface ZoneEditDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  zone: WorkZone | null;
  onSave: (zone: WorkZone) => void;
}

const emptyZone: WorkZone = {
  id: '',
  nombreZona: '',
  empresaId: 'empresa-1',
  adminZonaId: undefined,
  plan: 'estandar',
  modulosActivos: {
    ventas: true,
    mantenimiento: true,
    instalacion: false,
    almacen: false,
    soporte: true,
    proyectos: true,
    inventario: true,
    tareas: true,
    documentos: false,
    financial: false,
    logistics: false,
    produccion: false,
  },
};

export function ZoneEditDialog({ isOpen, onOpenChange, zone, onSave }: ZoneEditDialogProps) {
  const empresaId = getCurrentEmpresaId();
  const companyData = getCompanyData(empresaId);
  const { MODULOS } = companyData;
  const [zoneData, setZoneData] = useState<WorkZone>(zone || emptyZone);

  useEffect(() => {
    setZoneData(zone || emptyZone);
  }, [zone, isOpen]);

  const handleSave = () => {
    onSave(zoneData);
  };
  
  const handleModuleChange = (moduleId: keyof ModulosERP, checked: boolean) => {
    setZoneData(prev => ({
      ...prev,
      modulosActivos: {
        ...prev.modulosActivos,
        [moduleId]: checked,
      }
    }));
  };

  const handlePlanChange = (plan: LicensePlanType) => {
     setZoneData(prev => ({
      ...prev,
      plan: plan,
      // Simulamos la activación/desactivación de módulos según el plan
      modulosActivos: {
        ...prev.modulosActivos,
        documentos: plan === 'avanzado',
        financial: plan === 'avanzado'
      }
    }));
  }

  const possibleAdmins = companyData.USUARIOS.filter(u => u.rol === 'admin_regional' || u.rol === 'super_admin');

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>{zone ? 'Editar Zona y Licencia' : 'Crear Nueva Zona'}</DialogTitle>
          <DialogDescription>
            {zone ? 'Modifica los detalles de la zona y los módulos activos.' : 'Define una nueva zona y asigna sus configuraciones.'}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4 max-h-[70vh] overflow-y-auto pr-2">
          <div className="space-y-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="zone-name" className="text-right">Nombre</Label>
              <Input
                id="zone-name"
                value={zoneData.nombreZona}
                onChange={(e) => setZoneData({ ...zoneData, nombreZona: e.target.value })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="zone-admin" className="text-right">Admin</Label>
              <Select
                value={zoneData.adminZonaId || ''}
                onValueChange={(value) => setZoneData({ ...zoneData, adminZonaId: value })}
              >
                <SelectTrigger id="zone-admin" className="col-span-3">
                  <SelectValue placeholder="Seleccionar administrador" />
                </SelectTrigger>
                <SelectContent>
                  {possibleAdmins.map(admin => (
                    <SelectItem key={admin.id} value={admin.id}>
                      {admin.nombre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="zone-plan" className="text-right">Plan</Label>
              <Select
                value={zoneData.plan || ''}
                onValueChange={(value) => handlePlanChange(value as LicensePlanType)}
              >
                <SelectTrigger id="zone-plan" className="col-span-3">
                  <SelectValue placeholder="Seleccionar plan" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="estandar">Estándar</SelectItem>
                  <SelectItem value="avanzado">Avanzado</SelectItem>
                  <SelectItem value="personalizado">Personalizado</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <Separator className="my-2" />
          <div>
            <h4 className="font-medium text-sm mb-4">Módulos ERP Activos</h4>
            <div className="space-y-4">
                {MODULOS.map(modulo => (
                    <div key={modulo.id} className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                        <Label htmlFor={modulo.id} className="text-sm">{modulo.label}</Label>
                        <Switch
                            id={modulo.id}
                            checked={zoneData.modulosActivos[modulo.id]}
                            onCheckedChange={(checked) => handleModuleChange(modulo.id, checked)}
                            disabled={zoneData.plan !== 'personalizado'}
                        />
                    </div>
                ))}
            </div>
             {zoneData.plan !== 'personalizado' && (
              <p className="text-xs text-muted-foreground mt-2">Los módulos se gestionan automáticamente según el plan. Cambia a "Personalizado" para editarlos manualmente.</p>
            )}
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
          <Button onClick={handleSave} disabled={!zoneData.nombreZona}>Guardar Cambios</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
