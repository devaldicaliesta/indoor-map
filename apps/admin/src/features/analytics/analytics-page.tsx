import { EmptyState, Tabs, TabsContent, TabsList, TabsTrigger } from '@indoor/ui';
import { useSearchParams } from 'react-router';
import { ModulePage, ModuleRoute } from '../../app/module-route';
import { useSelectedVenue } from '../../app/venue-store';
import { AnalyticsOverview } from './analytics-overview';
import { CrowdTab } from './crowd-tab';
import { LocationPerformanceTab } from './location-performance-tab';

const TABS = ['overview', 'locations', 'crowd'] as const;
type Tab = (typeof TABS)[number];

export function AnalyticsPage() {
  const { venue } = useSelectedVenue();
  // Tab di URL agar tautan dan muat ulang membuka tab yang sama.
  const [params, setParams] = useSearchParams();
  const requested = params.get('tab');
  const tab: Tab = TABS.find((t) => t === requested) ?? 'overview';
  return (
    <ModuleRoute module="analytics">
      {(access) => (
        <ModulePage module="analytics" access={access}>
          {venue ? (
            <Tabs
              key={venue.id}
              value={tab}
              onValueChange={(value) => setParams({ tab: value }, { replace: true })}
            >
              <TabsList>
                <TabsTrigger value="overview" data-tour="analytics-tab-overview">
                  Ringkasan
                </TabsTrigger>
                <TabsTrigger value="locations" data-tour="analytics-tab-locations">
                  Kinerja lokasi
                </TabsTrigger>
                <TabsTrigger value="crowd" data-tour="analytics-tab-crowd">
                  Keramaian
                </TabsTrigger>
              </TabsList>
              <TabsContent value="overview">
                <AnalyticsOverview venue={venue} />
              </TabsContent>
              <TabsContent value="locations">
                <LocationPerformanceTab venue={venue} />
              </TabsContent>
              <TabsContent value="crowd">
                <CrowdTab venue={venue} />
              </TabsContent>
            </Tabs>
          ) : (
            <EmptyState
              title="Belum ada venue"
              description="Buat venue di menu Venue untuk melihat analitik pemakaian."
            />
          )}
        </ModulePage>
      )}
    </ModuleRoute>
  );
}
