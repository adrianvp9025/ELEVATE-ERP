import { InventoryForm } from '@/components/dashboard/inventory/inventory-form';

export default function NewInventoryItemPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold tracking-tight mb-6">Agregar Nuevo Ítem al Inventario</h1>
      <InventoryForm />
    </div>
  );
}
