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
  Users,
  Wrench,
  FileText,
  Building2,
  Settings,
  HelpCircle,
  SlidersHorizontal,
  FileBarChart2,
  Contact,
  CreditCard,
  MessageSquareWarning,
  ClipboardList,
  LogOut,
  Box,
  CalendarDays,
  FolderKanban,
  TrendingUp,
  Archive,
  Handshake,
  Lightbulb,
  Brain,
  Route,
  GraduationCap,
  Briefcase,
  ChevronDown,
  Factory,
  ClipboardEdit,
  ShieldCheck,
  HardHat,
  PenTool,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Separator } from './ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import type { ModulosERP } from '@/lib/types';
import * as React from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';


const allMenuGroups = [
  {
    title: 'Planificación y Ventas',
    icon: Briefcase,
    items: [
      { href: '/dashboard/quotes', label: 'Cotizaciones', icon: FileBarChart2, module: 'ventas' },
      { href: '/dashboard/projects', label: 'Proyectos', icon: ClipboardList, module: 'proyectos' },
      { href: '/dashboard/contracts', label: 'Gestión de Contratos', icon: Handshake, module: 'documentos' }, // Re-using for now
    ]
  },
  {
    title: 'Operaciones y Técnicos',
    icon: Wrench,
    items: [
      { href: '/dashboard/production', label: 'Producción', icon: Factory, module: 'produccion' },
      { href: '/dashboard/installations', label: 'Instalaciones', icon: HardHat, module: 'instalacion' },
      { href: '/dashboard/maintenance', label: 'Mantenimiento', icon: PenTool, module: 'mantenimiento' },
      { href: '/dashboard/tasks', label: 'Tareas Técnicas', icon: ClipboardEdit, module: 'tareas' },
      { href: '/dashboard/calendar', label: 'Calendario', icon: CalendarDays, module: 'tareas' },
      { href: '/dashboard/logistics', label: 'Rutas y Movilidad', icon: Route, module: 'logistics' },
      { href: '/dashboard/reports', label: 'Reportes Técnicos', icon: FileText, module: 'mantenimiento' },
    ]
  },
  {
    title: 'Gestión de Activos',
    icon: Building2,
    items: [
      { href: '/dashboard/equipment', label: 'Equipos', icon: Wrench, module: 'mantenimiento' },
      { href: '/dashboard/inventory', label: 'Inventario', icon: Box, module: 'inventario' },
      { href: '/dashboard/warranties', label: 'Garantías', icon: ShieldCheck, module: 'ventas' },
    ]
  },
  {
    title: 'Administración',
    icon: Users,
    items: [
      { href: '/dashboard/users', label: 'Gestión de Usuarios', icon: Users, admin: true },
      { href: '/dashboard/payments', label: 'Pagos y Facturas', icon: CreditCard, module: 'financial' },
      { href: '/dashboard/documents', label: 'Gestión Documental', icon: FolderKanban, module: 'documentos' },
      { href: '/dashboard/processes', label: 'Procesos Dinámicos', icon: ClipboardEdit, module: 'produccion' },
      { href: '/dashboard/admin/backups', label: 'Backups', icon: Archive, admin: true },
      { href: '/dashboard/client-portal', label: 'Portal del Cliente', icon: Contact, admin: true },
    ]
  },
  {
    title: 'Inteligencia y Análisis',
    icon: Brain,
    items: [
      { href: '/dashboard/analytics/financial', label: 'Análisis Financiero', icon: TrendingUp, module: 'financial' },
      { href: '/dashboard/predictive-maintenance', label: 'Mantenimiento Predictivo', icon: Lightbulb, module: 'mantenimiento' },
      { href: '/dashboard/intelligent-settings', label: 'Configuración Inteligente', icon: Brain, admin: true },
    ]
  },
   {
    title: 'Desarrollo y Capacitación',
    icon: GraduationCap,
    items: [
      { href: '/dashboard/training', label: 'Capacitación', icon: GraduationCap, module: 'soporte' },
    ]
  },
   {
    title: 'Soporte',
    icon: MessageSquareWarning,
    items: [
        { href: '/dashboard/tickets', label: 'Tickets (PQRS)', icon: MessageSquareWarning, module: 'soporte' },
    ]
  }
];


const footerMenuItems = [
  { href: '/dashboard/settings', label: 'Configuración', icon: Settings },
  { href: '/dashboard/help', label: 'Ayuda y Soporte', icon: HelpCircle },
];

export function MainNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();
  // NOTE: The dynamic menu logic has been removed to ensure stability.
  // To re-implement permissions, introduce a reliable state management for user and activeModules.
  const menuGroups = allMenuGroups;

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
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-8 h-8 text-primary" />
          <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <h2 className="text-lg font-semibold font-headline text-primary">Elevate ERP</h2>
            <p className="text-xs text-muted-foreground">Panel de Administrador</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href="/dashboard">
              <SidebarMenuButton
                isActive={pathname === '/dashboard'}
                tooltip="Resumen"
              >
                <Home />
                <span className="group-data-[collapsible=icon]:hidden">Resumen</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>

          <Accordion type="multiple" defaultValue={menuGroups.map(g => g.title)} className="w-full space-y-1">
            {menuGroups.map((group) => (
              <AccordionItem key={group.title} value={group.title} className="border-none">
                <AccordionTrigger
                  className="flex flex-1 items-start justify-between w-full p-2 text-sm font-normal rounded-md group-data-[collapsible=icon]:justify-center hover:bg-sidebar-accent data-[state=open]:bg-sidebar-accent group-data-[collapsible=icon]:[&>svg]:hidden"
                >
                  <div className="flex flex-1 items-start gap-2 min-w-0">
                    <group.icon />
                    <span className="text-wrap break-words group-data-[collapsible=icon]:hidden">{group.title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-1 pl-6 space-y-1 group-data-[collapsible=icon]:hidden">
                  {group.items.map((item) => (
                    <SidebarMenuItem key={item.href}>
                      <Link href={item.href}>
                        <SidebarMenuButton
                           variant="ghost"
                           size="sm"
                           isActive={
                            pathname.startsWith(item.href) &&
                            (item.href === '/dashboard' ? pathname === item.href : true)
                          }
                          tooltip={item.label}
                          className="items-start"
                        >
                          <item.icon />
                          <span className="text-wrap break-words leading-tight">{item.label}</span>
                        </SidebarMenuButton>
                      </Link>
                    </SidebarMenuItem>
                  ))}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="p-2 mt-auto border-t border-sidebar-border">
        <SidebarMenu>
          {footerMenuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href}>
                <SidebarMenuButton
                  isActive={pathname.startsWith(item.href)}
                  tooltip={item.label}
                  variant="ghost"
                >
                  <item.icon />
                  <span className="group-data-[collapsible=icon]:hidden">{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
        <Separator className="my-2" />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
             <SidebarMenuButton variant="ghost" className="w-full justify-start h-auto p-2">
                <Avatar className="h-9 w-9">
                    <AvatarImage src="https://placehold.co/100x100.png" alt="@shadcn" data-ai-hint="person avatar" />
                    <AvatarFallback>SA</AvatarFallback>
                </Avatar>
                <div className="ml-2 text-left group-data-[collapsible=icon]:hidden">
                    <p className="text-sm font-medium">Super Admin</p>
                    <p className="text-xs text-muted-foreground">admin@elevate.com</p>
                </div>
              </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56 mb-2" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">Super Admin</p>
                    <p className="text-xs leading-none text-muted-foreground">
                    admin@elevate.com
                    </p>
                </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut} className="cursor-pointer">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Cerrar Sesión</span>
                </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </>
  );
}
