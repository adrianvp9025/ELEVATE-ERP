import { ContractForm } from '@/components/dashboard/contracts/contract-form';

export default function NewContractPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold tracking-tight mb-6">Crear Nuevo Contrato</h1>
      <ContractForm />
    </div>
  );
}
