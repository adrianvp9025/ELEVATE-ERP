import { PaymentManagement } from "@/components/dashboard/payments/payment-management";

export default function PaymentsAdminPage() {
  return (
    <div className="flex-1 space-y-4">
       <div className="space-y-1 mb-6">
            <h1 className="text-3xl font-bold tracking-tight">Gestión de Pagos</h1>
            <p className="text-muted-foreground">
                Supervisa, aprueba y gestiona todos los pagos de los clientes.
            </p>
        </div>
      <PaymentManagement />
    </div>
  );
}
