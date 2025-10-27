'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { MainNav } from '@/components/main-nav';
import { DashboardHeader } from '@/components/dashboard/header';
import { ClientNav } from './client-portal/components/client-nav';
import { ClientHeader } from './client-portal/components/client-header';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';


export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isClientPortal = pathname.startsWith('/dashboard/client-portal');
  
  const empresaId = getCurrentEmpresaId();
  const { CLIENTES } = getCompanyData(empresaId);

  const cliente = isClientPortal ? CLIENTES.find(c => c.id === 'cliente-1') : null;

  return (
    <SidebarProvider>
      <Sidebar>
        {isClientPortal ? (
          <ClientNav clientName={cliente?.nombre || 'Cliente'} />
        ) : (
          <MainNav />
        )}
      </Sidebar>
      <SidebarInset>
        <div className="flex flex-col min-h-screen">
          {isClientPortal ? <ClientHeader /> : <DashboardHeader />}
          <main className={isClientPortal ? "flex-1 p-4 md:p-6 lg:p-8 bg-muted/40" : "flex-1 p-4 md:p-6 lg:p-8"}>
            {children}
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
