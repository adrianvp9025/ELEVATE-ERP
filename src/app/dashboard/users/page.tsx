import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { UserManagement } from '@/components/dashboard/users/user-management';
import { ZoneManagement } from '@/components/dashboard/zones/zone-management';
import { Building2, Users } from 'lucide-react';

export default function UserAdminPage() {
  return (
    <div className="flex-1 space-y-4">
      <h1 className="text-3xl font-bold tracking-tight">Administración Principal</h1>
      <p className="text-muted-foreground">
        Gestiona usuarios, roles y zonas de trabajo para tu organización.
      </p>
      <Tabs defaultValue="users" className="space-y-4">
        <TabsList>
          <TabsTrigger value="users">
            <Users className="mr-2 h-4 w-4" />
            Gestión de Usuarios
          </TabsTrigger>
          <TabsTrigger value="zones">
            <Building2 className="mr-2 h-4 w-4" />
            Zonas y Licencias
          </TabsTrigger>
        </TabsList>
        <TabsContent value="users" className="mt-0">
          <UserManagement />
        </TabsContent>
        <TabsContent value="zones" className="mt-0">
          <ZoneManagement />
        </TabsContent>
      </Tabs>
    </div>
  );
}
