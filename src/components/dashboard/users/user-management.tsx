'use client';

import { useState, useMemo, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreHorizontal, UserPlus, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import type { User, UserRole } from '@/lib/types';
import { ApproveUserDialog } from './approve-user-dialog';
import { collection, query, where, onSnapshot, doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';

export function UserManagement() {
  const empresaId = getCurrentEmpresaId();
  const { ROLES, ZONAS_DE_TRABAJO } = getCompanyData(empresaId);
  const { toast } = useToast();

  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [zoneFilter, setZoneFilter] = useState('all');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isApproveDialogOpen, setIsApproveDialogOpen] = useState(false);

  useEffect(() => {
    if (!db) {
        toast({
            variant: "destructive",
            title: "Error de Configuración",
            description: "La conexión a Firebase no está disponible. Revisa tu archivo .env.local."
        });
        setIsLoading(false);
        return;
    }
    setIsLoading(true);
    const q = query(collection(db, 'USUARIOS'), where('empresaId', '==', empresaId));
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const usersData: User[] = [];
      querySnapshot.forEach((doc) => {
        usersData.push({ id: doc.id, ...doc.data() } as User);
      });
      setUsers(usersData);
      setIsLoading(false);
    }, (error) => {
      console.error("Error fetching users:", error);
      setIsLoading(false);
      toast({
        variant: 'destructive',
        title: 'Error al cargar usuarios',
        description: 'No se pudieron obtener los datos de los usuarios. Revisa las reglas de seguridad de Firestore.',
      });
    });

    return () => unsubscribe();
  }, [empresaId, toast]);


  const filteredUsers = useMemo(() => {
    return users
      .filter(user => user.nombre.toLowerCase().includes(filter.toLowerCase()) || user.correo.toLowerCase().includes(filter.toLowerCase()))
      .filter(user => roleFilter === 'all' || user.rol === roleFilter)
      .filter(user => statusFilter === 'all' || (statusFilter === 'aprobado' ? user.aprobado : !user.aprobado))
      .filter(user => zoneFilter === 'all' || user.zonaTrabajoId === zoneFilter);
  }, [users, filter, roleFilter, statusFilter, zoneFilter]);

  const handleApprove = (user: User) => {
    setSelectedUser(user);
    setIsApproveDialogOpen(true);
  };
  
  const handleConfirmApproval = async (userId: string, rol: UserRole, zonaTrabajoId: string) => {
    if (!db) return;
    try {
      const userRef = doc(db, 'USUARIOS', userId);
      await updateDoc(userRef, {
        aprobado: true,
        rol,
        zonaTrabajoId
      });
      toast({ title: "Usuario Aprobado", description: "El usuario ahora tiene acceso al sistema." });
    } catch (error) {
       toast({
        variant: 'destructive',
        title: 'Error al aprobar',
        description: 'No se pudo actualizar el usuario en la base de datos.',
      });
    } finally {
      setIsApproveDialogOpen(false);
      setSelectedUser(null);
    }
  };

  const getZoneName = (zoneId?: string) => {
    if (!zoneId) return 'N/A';
    return ZONAS_DE_TRABAJO.find(z => z.id === zoneId)?.nombreZona || 'Desconocida';
  };

  const getRoleName = (role: UserRole) => {
    return ROLES.find(r => r.value === role)?.label || 'No asignado';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Usuarios</CardTitle>
        <CardDescription>
          Busca, filtra y gestiona los usuarios de la plataforma.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row gap-2 mb-4">
          <Input
            placeholder="Buscar por nombre o correo..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="max-w-sm"
          />
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="sm:w-[160px]">
              <SelectValue placeholder="Estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los estados</SelectItem>
              <SelectItem value="aprobado">Aprobado</SelectItem>
              <SelectItem value="pendiente">Pendiente</SelectItem>
            </SelectContent>
          </Select>
          <Select value={roleFilter} onValueChange={setRoleFilter}>
            <SelectTrigger className="sm:w-[180px]">
              <SelectValue placeholder="Rol" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los roles</SelectItem>
              {ROLES.map(r => <SelectItem key={r.value} value={r.value}>{r.label}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={zoneFilter} onValueChange={setZoneFilter}>
            <SelectTrigger className="sm:w-[180px]">
              <SelectValue placeholder="Zona" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas las zonas</SelectItem>
              {ZONAS_DE_TRABAJO.map(z => <SelectItem key={z.id} value={z.id}>{z.nombreZona}</SelectItem>)}
            </SelectContent>
          </Select>
          <Button className="ml-auto">
            <UserPlus className="mr-2 h-4 w-4" />
            Invitar Usuario
          </Button>
        </div>
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>Usuario</TableHead>
                    <TableHead>Rol</TableHead>
                    <TableHead>Zona de Trabajo</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>
                    <span className="sr-only">Acciones</span>
                    </TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {isLoading ? (
                    <TableRow>
                        <TableCell colSpan={5} className="h-24 text-center">
                            <div className="flex justify-center items-center">
                                <Loader2 className="mr-2 h-4 w-4 animate-spin"/> Cargando usuarios...
                            </div>
                        </TableCell>
                    </TableRow>
                ) : filteredUsers.length > 0 ? (
                    filteredUsers.map((user) => (
                    <TableRow key={user.id}>
                        <TableCell className="font-medium">
                            <div className="flex flex-col">
                                <span>{user.nombre}</span>
                                <span className="text-sm text-muted-foreground">{user.correo}</span>
                            </div>
                        </TableCell>
                        <TableCell>{getRoleName(user.rol)}</TableCell>
                        <TableCell>{getZoneName(user.zonaTrabajoId)}</TableCell>
                        <TableCell>
                        <Badge variant={user.aprobado ? 'default' : 'destructive'}>
                            {user.aprobado ? 'Aprobado' : 'Pendiente'}
                        </Badge>
                        </TableCell>
                        <TableCell>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                            <Button aria-haspopup="true" size="icon" variant="ghost">
                                <MoreHorizontal className="h-4 w-4" />
                                <span className="sr-only">Menú de acciones</span>
                            </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                            {!user.aprobado && (
                                <DropdownMenuItem onClick={() => handleApprove(user)}>
                                    <CheckCircle className="mr-2 h-4 w-4" />
                                    Aprobar Usuario
                                </DropdownMenuItem>
                            )}
                            <DropdownMenuItem>Editar Rol y Zona</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive">
                                <XCircle className="mr-2 h-4 w-4" />
                                Rechazar/Desactivar
                            </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                        </TableCell>
                    </TableRow>
                    ))
                ) : (
                    <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center">
                        No se encontraron resultados.
                    </TableCell>
                    </TableRow>
                )}
                </TableBody>
            </Table>
        </div>
        {selectedUser && (
            <ApproveUserDialog
                isOpen={isApproveDialogOpen}
                onOpenChange={setIsApproveDialogOpen}
                user={selectedUser}
                onConfirm={handleConfirmApproval}
            />
        )}
      </CardContent>
    </Card>
  );
}
