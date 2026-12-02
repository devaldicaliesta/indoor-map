import { INFO_POINT_HEARTBEAT_SECONDS, type VenueId } from '@indoor/domain';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { data } from '../../app/data-client';

const devicesKey = (venueId: VenueId) => ['info-point-devices', venueId] as const;

/** Keadaan perangkat, dibaca ulang sesering heartbeat agar status online tetap segar. */
export function useInfoPointDevices(venueId: VenueId) {
  return useQuery({
    queryKey: devicesKey(venueId),
    queryFn: () => data.infoPoints.listDevices(venueId),
    refetchInterval: INFO_POINT_HEARTBEAT_SECONDS * 1000,
  });
}

export function useVenueSettings(venueId: VenueId) {
  return useQuery({ queryKey: ['venue', venueId], queryFn: () => data.venues.get(venueId) });
}

export function useCreatePairingCode() {
  return useMutation({
    mutationFn: (infoPointId: string) => data.infoPoints.createPairingCode(infoPointId),
  });
}

export function useRevokeDevice(venueId: VenueId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (infoPointId: string) => data.infoPoints.revokeDevice(infoPointId),
    onSettled: () => queryClient.invalidateQueries({ queryKey: devicesKey(venueId) }),
  });
}

export function useReloadInfoPoints(venueId: VenueId) {
  return useMutation({
    mutationFn: (infoPointId?: string) => data.infoPoints.requestReload(venueId, infoPointId),
  });
}

export function useSetPairingRequired(venueId: VenueId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (required: boolean) => data.venues.setInfoPointPairingRequired(venueId, required),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['venue', venueId] }),
  });
}
