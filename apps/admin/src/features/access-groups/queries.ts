import type { AccessGroupId, VenueId } from '@indoor/domain';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { data } from '../../app/data-client';

export const accessGroupsKey = (venueId: VenueId | null) => ['access-groups', venueId] as const;
const membersKey = (groupId: AccessGroupId) => ['access-group-members', groupId] as const;

export function useAccessGroups(venueId: VenueId | null) {
  return useQuery({
    queryKey: accessGroupsKey(venueId),
    queryFn: () => data.accessGroups.list(venueId as VenueId),
    enabled: venueId !== null,
  });
}

export function useAccessGroupCandidates(venueId: VenueId) {
  return useQuery({
    queryKey: ['access-group-candidates', venueId],
    queryFn: () => data.accessGroups.candidates(venueId),
  });
}

export function useAccessGroupMembers(groupId: AccessGroupId) {
  return useQuery({
    queryKey: membersKey(groupId),
    queryFn: () => data.accessGroups.members(groupId),
  });
}

export function useSaveAccessGroup(venueId: VenueId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, name }: { id: AccessGroupId | null; name: string }) =>
      id ? data.accessGroups.rename(id, name) : data.accessGroups.create(venueId, name),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: accessGroupsKey(venueId) }),
  });
}

export function useRemoveAccessGroup(venueId: VenueId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: AccessGroupId) => data.accessGroups.remove(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: accessGroupsKey(venueId) }),
  });
}

export function useToggleMember(venueId: VenueId, groupId: AccessGroupId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ userId, member }: { userId: string; member: boolean }) =>
      member
        ? data.accessGroups.addMember(groupId, userId)
        : data.accessGroups.removeMember(groupId, userId),
    onSettled: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: membersKey(groupId) }),
        queryClient.invalidateQueries({ queryKey: accessGroupsKey(venueId) }),
      ]),
  });
}
