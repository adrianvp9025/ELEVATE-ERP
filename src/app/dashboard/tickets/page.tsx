import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TicketManagement } from '@/components/dashboard/tickets/ticket-management';
import { FaqManagement } from '@/components/dashboard/tickets/faq-management';
import { List, HelpCircle } from 'lucide-react';

export default function AdminTicketsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Gestión de Soporte (PQRS)</h1>
                <p className="text-muted-foreground">Gestiona los tickets de clientes y la base de conocimientos del asistente IA.</p>
            </div>
             <Tabs defaultValue="tickets" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="tickets"><List className="mr-2 h-4 w-4"/>Bandeja de Tickets</TabsTrigger>
                    <TabsTrigger value="faq"><HelpCircle className="mr-2 h-4 w-4"/>Gestionar FAQ</TabsTrigger>
                </TabsList>
                <TabsContent value="tickets">
                    <TicketManagement />
                </TabsContent>
                <TabsContent value="faq">
                    <FaqManagement />
                </TabsContent>
            </Tabs>
        </div>
    );
}
