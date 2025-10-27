import { WarrantyForm } from '@/components/dashboard/warranties/warranty-form';

export default function NewWarrantyPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold tracking-tight mb-6">Registrar Nueva Garantía</h1>
      <WarrantyForm />
    </div>
  );
}
