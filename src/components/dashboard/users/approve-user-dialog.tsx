'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import type { User, UserRole } from '@/lib/types';

interface ApproveUserDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  user: User;
  onConfirm: (userId: string, role: UserRole, zoneId: string) => void;
}

export function ApproveUserDialog({ isOpen, onOpenChange, user, onConfirm }: ApproveUserDialogProps) {
  const empresaId = getCurrentEmpresaId();
  const companyData = getCompanyData(empresaId);
  const { ROLES } = companyData;

  const [selectedRole, setSelectedRole] = useState<UserRole | ''>('');
  const [selectedZone, setSelectedZone] = useState('');

  const handleConfirm = () => {
    if (selectedRole && selectedZone) {
      onConfirm(user.id, selectedRole, selectedZone);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Aprobar y Asignar Usuario</DialogTitle>
          <DialogDescription>
            Asigna un rol y una zona de trabajo a <span className="font-semibold">{user.nombre}</span>.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="role" className="text-right">Rol</Label>
            <Select
              value={selectedRole}
              onValueChange={(value) => setSelectedRole(value as UserRole)}
            >
              <SelectTrigger id="role" className="col-span-3">
                <SelectValue placeholder="Selecciona un rol" />
              </SelectTrigger>
              <SelectContent>
                {ROLES.filter(r => r.value !== 'no_asignado').map(role => (
                  <SelectItem key={role.value} value={role.value}>
                    {role.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="zone" className="text-right">Zona</Label>
            <Select value={selectedZone} onValueChange={setSelectedZone}>
              <SelectTrigger id="zone" className="col-span-3">
                <SelectValue placeholder="Selecciona una zona" />
              </SelectTrigger>
              <SelectContent>
                {companyData.ZONAS_DE_TRABAJO.map(zone => (
                  <SelectItem key={zone.id} value={zone.id}>
                    {zone.nombreZona}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
          <Button onClick={handleConfirm} disabled={!selectedRole || !selectedZone}>Aprobar Usuario</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
