import { EquipmentManagement } from "@/components/dashboard/equipment/equipment-management";

export default function EquipmentPage() {
  return (
    <div className="flex-1 space-y-4">
      <div className="space-y-1 mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Gestión de Equipos</h1>
        <p className="text-muted-foreground">
          Registra, visualiza y administra los equipos instalados de tus clientes.
        </p>
      </div>
      <EquipmentManagement />
    </div>
  );
}
