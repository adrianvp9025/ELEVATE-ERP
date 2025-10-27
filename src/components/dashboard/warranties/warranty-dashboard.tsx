'use client';
import { WarrantySummaryCards } from './warranty-summary-cards';
import { WarrantyList } from './warranty-list';

export function WarrantyDashboard() {
    return (
        <div className="space-y-6">
            <WarrantySummaryCards />
            <WarrantyList />
        </div>
    );
}
