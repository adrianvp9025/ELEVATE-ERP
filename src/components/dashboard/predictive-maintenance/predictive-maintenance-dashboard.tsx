'use client';
import { MaintenanceInsights } from './maintenance-insights';
import { MaintenanceCampaignList } from './maintenance-campaign-list';

export function PredictiveMaintenanceDashboard() {
    return (
        <div className="space-y-6">
            <MaintenanceInsights />
            <MaintenanceCampaignList />
        </div>
    );
}
