import { EquipmentList } from '@/components/dashboard/client-portal/equipment-list';

export default function ClientEquipmentPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Mis Equipos</h1>
                <p className="text-muted-foreground">Consulta el estado y el historial de servicio de tus equipos instalados.</p>
            </div>
            <EquipmentList />
        </div>
    );
}
