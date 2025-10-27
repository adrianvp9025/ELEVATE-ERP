'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Home,
  Wrench,
  FileText,
  FileBarChart2,
  Settings,
  HelpCircle,
  Building,
  CreditCard,
  MessageSquareWarning,
  LogOut,
  ClipboardList,
  History
} from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

const assetManagementItems = [
    { href: '/dashboard/client-portal/equipment', label: 'Mis Equipos', icon: Wrench },
    { href: '/dashboard/client-portal/projects', label: 'Mis Proyectos', icon: ClipboardList },
    { href: '/dashboard/client-portal/tasks', label: 'Historial de Tareas', icon: History },
]

const financialItems = [
    { href: '/dashboard/client-portal/reports', label: 'Reportes Técnicos', icon: FileText },
    { href: '/dashboard/client-portal/quotes', label: 'Cotizaciones', icon: FileBarChart2 },
    { href: '/dashboard/client-portal/payments', label: 'Pagos y Facturas', icon: CreditCard },
]

const supportItems = [
    { href: '/dashboard/client-portal/tickets', label: 'Tickets (PQRS)', icon: MessageSquareWarning },
]


export function ClientNav({ clientName }: { clientName: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();

  const handleSignOut = async () => {
    if (!auth) {
        toast({ variant: 'destructive', title: 'Error', description: 'El servicio de autenticación no está disponible.' });
        return;
    }
    try {
      await signOut(auth);
      toast({ title: 'Has cerrado sesión exitosamente.' });
      router.push('/');
    } catch (error) {
      toast({ variant: 'destructive', title: 'Error', description: 'No se pudo cerrar la sesión.' });
    }
  };


  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
            <Building className="w-8 h-8 text-primary" />
            <div className="flex flex-col">
                <h2 className="text-lg font-semibold font-headline text-primary">{clientName}</h2>
                <p className="text-xs text-muted-foreground">Portal del Cliente</p>
            </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
            <SidebarMenuItem>
              <Link href="/dashboard/client-portal">
                <SidebarMenuButton
                  isActive={pathname === '/dashboard/client-portal'}
                  tooltip="Resumen"
                >
                  <Home />
                  <span>Resumen</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>

             <Accordion type="multiple" className="w-full space-y-1">
                 <AccordionItem value="assets" className="border-none">
                    <AccordionTrigger className="p-2 rounded-md hover:bg-sidebar-accent justify-between text-sidebar-foreground w-full group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:[&>svg]:hidden text-sm font-normal data-[state=open]:bg-sidebar-accent">
                       <div className="flex flex-1 items-center gap-2 min-w-0"><Wrench/><span className="truncate group-data-[collapsible=icon]:hidden">Gestión de Activos</span></div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-1 pl-6 space-y-1">
                       {assetManagementItems.map((item) => (
                        <SidebarMenuItem key={item.href}>
                            <Link href={item.href}>
                                <SidebarMenuButton isActive={pathname.startsWith(item.href)} tooltip={item.label} className="h-8">
                                <item.icon /><span>{item.label}</span>
                                </SidebarMenuButton>
                            </Link>
                        </SidebarMenuItem>
                       ))}
                    </AccordionContent>
                </AccordionItem>
                 <AccordionItem value="docs" className="border-none">
                    <AccordionTrigger className="p-2 rounded-md hover:bg-sidebar-accent justify-between text-sidebar-foreground w-full group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:[&>svg]:hidden text-sm font-normal data-[state=open]:bg-sidebar-accent">
                       <div className="flex flex-1 items-center gap-2 min-w-0"><FileText/><span className="truncate group-data-[collapsible=icon]:hidden">Documentos y Finanzas</span></div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-1 pl-6 space-y-1">
                       {financialItems.map((item) => (
                        <SidebarMenuItem key={item.href}>
                            <Link href={item.href}>
                                <SidebarMenuButton isActive={pathname.startsWith(item.href)} tooltip={item.label} className="h-8">
                                <item.icon /><span>{item.label}</span>
                                </SidebarMenuButton>
                            </Link>
                        </SidebarMenuItem>
                       ))}
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="support" className="border-none">
                    <AccordionTrigger className="p-2 rounded-md hover:bg-sidebar-accent justify-between text-sidebar-foreground w-full group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:[&>svg]:hidden text-sm font-normal data-[state=open]:bg-sidebar-accent">
                       <div className="flex flex-1 items-center gap-2 min-w-0"><MessageSquareWarning/><span className="truncate group-data-[collapsible=icon]:hidden">Soporte</span></div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-1 pl-6 space-y-1">
                       {supportItems.map((item) => (
                        <SidebarMenuItem key={item.href}>
                            <Link href={item.href}>
                                <SidebarMenuButton isActive={pathname.startsWith(item.href)} tooltip={item.label} className="h-8">
                                <item.icon /><span>{item.label}</span>
                                </SidebarMenuButton>
                            </Link>
                        </SidebarMenuItem>
                       ))}
                    </AccordionContent>
                </AccordionItem>
             </Accordion>
        </SidebarMenu>
      </SidebarContent>
      <Separator className="my-2" />
      <SidebarFooter className="p-2">
        <SidebarMenu>
            <SidebarMenuItem>
                <Link href="/dashboard/client-portal/settings">
                    <SidebarMenuButton tooltip="Configuración" isActive={pathname.startsWith('/dashboard/client-portal/settings')}>
                        <Settings />
                        <span>Configuración</span>
                    </SidebarMenuButton>
                </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <Link href="#">
                    <SidebarMenuButton tooltip="Ayuda y Soporte">
                        <HelpCircle />
                        <span>Ayuda y Soporte</span>
                    </SidebarMenuButton>
                </Link>
            </SidebarMenuItem>
             <SidebarMenuItem>
                <SidebarMenuButton tooltip="Cerrar Sesión" onClick={handleSignOut}>
                    <LogOut />
                    <span>Cerrar Sesión</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
