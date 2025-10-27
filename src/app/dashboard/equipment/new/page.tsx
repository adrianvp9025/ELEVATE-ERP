import { EquipmentForm } from '@/components/dashboard/equipment/equipment-form';

export default function NewEquipmentPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold tracking-tight mb-6">Registrar Nuevo Equipo</h1>
      <EquipmentForm />
    </div>
  );
}
