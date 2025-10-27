'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { PlusCircle, MoreHorizontal, ArrowRight, AlertCircle } from 'lucide-react';
import type { InventarioItem, InventarioCategoria } from '@/lib/types';
import { cn } from '@/lib/utils';
import { formatCurrency } from '@/lib/utils';
import { InventoryCategoryChart } from './inventory-category-chart';

export function InventoryManagement() {
  const empresaId = getCurrentEmpresaId();
  const { INVENTARIO, ZONAS_DE_TRABAJO } = getCompanyData(empresaId);

  const [inventoryItems, setInventoryItems] = useState<InventarioItem[]>(INVENTARIO);
  const [filter, setFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');
  const [stockStatusFilter, setStockStatusFilter] = useState('all');

  const filteredItems = useMemo(() => {
    return inventoryItems
      .filter(item => 
        item.nombre.toLowerCase().includes(filter.toLowerCase()) ||
        item.codigo.toLowerCase().includes(filter.toLowerCase())
      )
      .filter(item => categoryFilter === 'all' || item.categoria === categoryFilter)
      .filter(item => locationFilter === 'all' || item.ubicacionId === locationFilter)
      .filter(item => {
        if (stockStatusFilter === 'all') return true;
        if (stockStatusFilter === 'ok') return item.stock > item.stockMinimo;
        if (stockStatusFilter === 'low') return item.stock <= item.stockMinimo && item.stock > 0;
        if (stockStatusFilter === 'out') return item.stock === 0;
        return true;
      });
  }, [inventoryItems, filter, categoryFilter, locationFilter, stockStatusFilter]);

  const getCategoryText = (category: InventarioCategoria) => {
    const map: Record<InventarioCategoria, string> = {
        repuesto: 'Repuesto',
        herramienta: 'Herramienta',
        consumible: 'Consumible'
    };
    return map[category];
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <InventoryCategoryChart />
        </div>
      </div>
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                  <CardTitle>Inventario General</CardTitle>
                  <CardDescription>
                      Gestiona y haz seguimiento a todos los ítems de tus almacenes.
                  </CardDescription>
              </div>
              <Button asChild>
                  <Link href="/dashboard/inventory/new">
                      <PlusCircle className="mr-2 h-4 w-4" />
                      Añadir Ítem
                  </Link>
              </Button>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 mt-4">
            <Input
              placeholder="Buscar por nombre o código..."
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="max-w-sm"
            />
            <Select value={locationFilter} onValueChange={setLocationFilter}>
              <SelectTrigger className="sm:w-[180px]">
                <SelectValue placeholder="Almacén" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los almacenes</SelectItem>
                {ZONAS_DE_TRABAJO.map(l => <SelectItem key={l.id} value={l.id}>{l.nombreZona}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="sm:w-[180px]">
                <SelectValue placeholder="Categoría" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las categorías</SelectItem>
                <SelectItem value="repuesto">Repuesto</SelectItem>
                <SelectItem value="herramienta">Herramienta</SelectItem>
                <SelectItem value="consumible">Consumible</SelectItem>
              </SelectContent>
            </Select>
             <Select value={stockStatusFilter} onValueChange={setStockStatusFilter}>
              <SelectTrigger className="sm:w-[180px]">
                <SelectValue placeholder="Estado de Stock" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todo el stock</SelectItem>
                <SelectItem value="ok">Stock OK</SelectItem>
                <SelectItem value="low">Stock bajo</SelectItem>
                <SelectItem value="out">Agotado</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Ítem</TableHead>
                <TableHead>Categoría</TableHead>
                <TableHead>Almacén</TableHead>
                <TableHead className="text-right">Stock</TableHead>
                <TableHead className="text-right">Costo Unit.</TableHead>
                <TableHead><span className="sr-only">Acciones</span></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredItems.length > 0 ? (
                filteredItems.map((item) => (
                  <TableRow key={item.id}>
                      <TableCell>
                          <div className="font-medium">{item.nombre}</div>
                          <div className="text-xs text-muted-foreground font-mono">{item.codigo.toUpperCase()}</div>
                      </TableCell>
                      <TableCell>
                          <Badge variant="outline">{getCategoryText(item.categoria)}</Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{ZONAS_DE_TRABAJO.find(l => l.id === item.ubicacionId)?.nombreZona}</TableCell>
                      <TableCell className="text-right">
                          <div className={cn("flex items-center justify-end gap-2 font-semibold", item.stock <= item.stockMinimo && "text-destructive")}>
                              {item.stock <= item.stockMinimo && <AlertCircle className="h-4 w-4" />}
                              {item.stock} / {item.stockMinimo}
                          </div>
                      </TableCell>
                      <TableCell className="text-right font-mono">{formatCurrency(item.costoUnitario)}</TableCell>
                      <TableCell className="text-right">
                          <Button asChild variant="ghost" size="sm">
                              <Link href={`/dashboard/inventory/${item.id}`}>
                                  Ver Detalles <ArrowRight className="ml-2 h-4 w-4" />
                              </Link>
                          </Button>
                      </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                    No se encontraron ítems con los filtros actuales.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
