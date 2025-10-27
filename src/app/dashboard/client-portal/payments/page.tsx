import { PaymentList } from '@/components/dashboard/client-portal/payment-list';
import { AccountStatus } from '@/components/dashboard/client-portal/account-status';
import { UploadReceiptForm } from '@/components/dashboard/client-portal/upload-receipt-form';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { History, Upload } from 'lucide-react';

export default function ClientPaymentsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Pagos y Estado de Cuenta</h1>
                <p className="text-muted-foreground">Consulta tu historial, facturas pendientes y sube tus comprobantes de pago.</p>
            </div>

            <AccountStatus />

             <Tabs defaultValue="history" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="history"><History className="mr-2 h-4 w-4"/>Historial y Facturas</TabsTrigger>
                    <TabsTrigger value="upload"><Upload className="mr-2 h-4 w-4"/>Subir Comprobante</TabsTrigger>
                </TabsList>
                <TabsContent value="history">
                    <PaymentList />
                </TabsContent>
                <TabsContent value="upload">
                    <UploadReceiptForm />
                </TabsContent>
            </Tabs>
        </div>
    );
}
