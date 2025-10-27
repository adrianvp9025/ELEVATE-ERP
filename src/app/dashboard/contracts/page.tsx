import { ContractList } from "@/components/dashboard/contracts/contract-list";

export default function ContractsPage() {
  return (
    <div className="flex-1 space-y-4">
      <div className="space-y-1 mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Gestión de Contratos</h1>
        <p className="text-muted-foreground">
          Administra, supervisa y haz seguimiento a todos los contratos con clientes.
        </p>
      </div>
      <ContractList />
    </div>
  );
}
