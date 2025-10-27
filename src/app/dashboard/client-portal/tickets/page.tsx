import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TicketList } from '@/components/dashboard/client-portal/ticket-list';
import { TicketForm } from '@/components/dashboard/client-portal/ticket-form';
import { FaqAssistant } from '@/components/dashboard/client-portal/faq-assistant';
import { List, PlusCircle, Bot } from 'lucide-react';

export default function ClientTicketsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Tickets de Soporte (PQRS)</h1>
                <p className="text-muted-foreground">Consulta a nuestro asistente, crea o gestiona tus peticiones, quejas, reclamos y solicitudes.</p>
            </div>
             <Tabs defaultValue="assistant" className="space-y-4">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="assistant"><Bot className="mr-2 h-4 w-4"/>Asistente IA</TabsTrigger>
                    <TabsTrigger value="list"><List className="mr-2 h-4 w-4"/>Ver Mis Tickets</TabsTrigger>
                    <TabsTrigger value="new"><PlusCircle className="mr-2 h-4 w-4"/>Crear Nuevo Ticket</TabsTrigger>
                </TabsList>
                <TabsContent value="assistant">
                    <FaqAssistant />
                </TabsContent>
                <TabsContent value="list">
                    <TicketList />
                </TabsContent>
                <TabsContent value="new">
                    <TicketForm />
                </TabsContent>
            </Tabs>
        </div>
    );
}
