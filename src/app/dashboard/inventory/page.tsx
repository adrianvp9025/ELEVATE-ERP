import { InventoryManagement } from "@/components/dashboard/inventory/inventory-management";

export default function InventoryPage() {
  return (
    <div className="flex-1 space-y-4">
      <div className="space-y-1 mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Gestión de Inventario</h1>
        <p className="text-muted-foreground">
          Controla los repuestos, herramientas y consumibles de tus almacenes.
        </p>
      </div>
      <InventoryManagement />
    </div>
  );
}
