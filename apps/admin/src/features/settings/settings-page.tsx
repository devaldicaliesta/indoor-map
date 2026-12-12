import { EmptyState, Tabs, TabsContent, TabsList, TabsTrigger } from '@indoor/ui';
import { useSearchParams } from 'react-router';
import { useCan } from '../../app/auth/can';
import { ModulePage, ModuleRoute } from '../../app/module-route';
import { useSelectedVenue } from '../../app/venue-store';
import { AccessGroupsPanel } from '../access-groups/access-groups-panel';
import { FacilityTypesPanel } from '../facilities/facility-types-panel';
import { AuditLog } from './audit-log';
import { BrandingPanel } from './branding/branding-settings';
import { DisplaySettingsPanel } from './display/display-settings';
import { EntrancesPanel } from './entrances/entrances-settings';
import { InstructionsPanel } from './instructions/instructions-panel';
import { LabelsPanel } from './labels/labels-settings';
import { SsoSettings } from './sso/sso-settings';
import { SystemSettingsForm } from './system-settings-form';

export function SettingsPage() {
  const { venue } = useSelectedVenue();
  // Sistem dan Catatan berlaku untuk seluruh instalasi, jadi hanya untuk Super Admin.
  const system = useCan('settings.system');
  // Tab di URL agar tautan (misalnya dari temuan validasi publish) membuka tab yang tepat.
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') ?? 'facility-types';
  return (
    <ModuleRoute module="settings">
      {(access) => (
        <ModulePage module="settings" access={access}>
          <Tabs value={tab} onValueChange={(value) => setParams({ tab: value }, { replace: true })}>
            <TabsList>
              <TabsTrigger value="facility-types" data-tour="settings-tab-facility-types">
                Jenis fasilitas
              </TabsTrigger>
              <TabsTrigger value="display" data-tour="settings-tab-display">
                Tampilan
              </TabsTrigger>
              <TabsTrigger value="branding" data-tour="settings-tab-branding">
                Branding
              </TabsTrigger>
              <TabsTrigger value="labels" data-tour="settings-tab-labels">
                Label istilah
              </TabsTrigger>
              <TabsTrigger value="instructions" data-tour="settings-tab-instructions">
                Instruksi
              </TabsTrigger>
              <TabsTrigger value="entrances" data-tour="settings-tab-entrances">
                Pintu masuk
              </TabsTrigger>
              <TabsTrigger value="access-groups" data-tour="settings-tab-access-groups">
                Kelompok akses
              </TabsTrigger>
              {system ? (
                <TabsTrigger value="system" data-tour="settings-tab-system">
                  Sistem
                </TabsTrigger>
              ) : null}
              {system ? (
                <TabsTrigger value="sso" data-tour="settings-tab-sso">
                  SSO
                </TabsTrigger>
              ) : null}
              {system ? (
                <TabsTrigger value="audit" data-tour="settings-tab-audit">
                  Catatan
                </TabsTrigger>
              ) : null}
            </TabsList>
            <TabsContent value="facility-types">
              {venue ? (
                <FacilityTypesPanel venueId={venue.id} venueName={venue.name} />
              ) : (
                <EmptyState
                  title="Belum ada venue"
                  description="Buat venue di menu Venue untuk mengatur jenis fasilitasnya."
                />
              )}
            </TabsContent>
            <TabsContent value="display">
              {venue ? (
                <DisplaySettingsPanel venueId={venue.id} />
              ) : (
                <EmptyState
                  title="Belum ada venue"
                  description="Buat venue di menu Venue untuk mengatur tampilannya."
                />
              )}
            </TabsContent>
            <TabsContent value="branding">
              {venue ? (
                <BrandingPanel venueId={venue.id} />
              ) : (
                <EmptyState
                  title="Belum ada venue"
                  description="Buat venue di menu Venue untuk mengatur branding-nya."
                />
              )}
            </TabsContent>
            <TabsContent value="labels">
              {venue ? (
                <LabelsPanel venueId={venue.id} />
              ) : (
                <EmptyState
                  title="Belum ada venue"
                  description="Buat venue di menu Venue untuk mengatur label istilahnya."
                />
              )}
            </TabsContent>
            <TabsContent value="instructions">
              {venue ? (
                <InstructionsPanel venueId={venue.id} />
              ) : (
                <EmptyState
                  title="Belum ada venue"
                  description="Buat venue di menu Venue untuk mengatur teks instruksinya."
                />
              )}
            </TabsContent>
            <TabsContent value="entrances">
              {venue ? (
                <EntrancesPanel venueId={venue.id} />
              ) : (
                <EmptyState
                  title="Belum ada venue"
                  description="Buat venue di menu Venue untuk menandai pintu masuknya."
                />
              )}
            </TabsContent>
            <TabsContent value="access-groups">
              {venue ? (
                <AccessGroupsPanel venueId={venue.id} venueName={venue.name} />
              ) : (
                <EmptyState
                  title="Belum ada venue"
                  description="Buat venue di menu Venue untuk mengatur kelompok aksesnya."
                />
              )}
            </TabsContent>
            {system ? (
              <TabsContent value="system">
                <SystemSettingsForm />
              </TabsContent>
            ) : null}
            {system ? (
              <TabsContent value="sso">
                <SsoSettings />
              </TabsContent>
            ) : null}
            {system ? (
              <TabsContent value="audit">
                <AuditLog />
              </TabsContent>
            ) : null}
          </Tabs>
        </ModulePage>
      )}
    </ModuleRoute>
  );
}
