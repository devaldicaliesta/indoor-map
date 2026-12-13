import type { RegisterSsoAccountInput } from '@indoor/data';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { data } from '../../../app/data-client';

const providersKey = ['sso', 'providers'] as const;
const accountsKey = ['sso', 'accounts'] as const;

export function useSsoProviders() {
  return useQuery({ queryKey: providersKey, queryFn: () => data.sso.providers() });
}

export function useSsoAccounts() {
  return useQuery({ queryKey: accountsKey, queryFn: () => data.sso.accounts() });
}

/** Perubahan SSO tercatat di audit dan mengubah daftar penyedia, akun, serta pengguna. */
function useSsoMutation<T>(mutationFn: (input: T) => Promise<unknown>) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSettled: async () => {
      await queryClient.invalidateQueries({ queryKey: ['sso'] });
      await queryClient.invalidateQueries({ queryKey: ['profiles', 'list'] });
      await queryClient.invalidateQueries({ queryKey: ['audit'] });
    },
  });
}

export const useAddSsoProvider = () =>
  useSsoMutation((input: { metadataXml: string; domains: string[] }) =>
    data.sso.addProvider(input),
  );

export const useRemoveSsoProvider = () =>
  useSsoMutation((providerId: string) => data.sso.removeProvider(providerId));

export const useRegisterSsoAccount = () =>
  useSsoMutation((input: RegisterSsoAccountInput) => data.sso.registerAccount(input));
