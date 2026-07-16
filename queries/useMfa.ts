import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getMfaStatus,
  enableMfa,
  verifyMfa,
  disableMfa,
  enableEmailMfa,
  verifyEmailMfa,
} from "@/services/auth";

export function useMfaStatus() {
  return useQuery({
    queryKey: ["mfa-status"],
    queryFn: getMfaStatus,
  });
}

export function useEnableMfa() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: enableMfa,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mfa-status"] });
    },
  });
}

export function useVerifyMfa() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (code: string) => verifyMfa(code),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mfa-status"] });
    },
  });
}

export function useDisableMfa() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (password: string) => disableMfa(password),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mfa-status"] });
    },
  });
}

export function useEnableEmailMfa() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: enableEmailMfa,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mfa-status"] });
    },
  });
}

export function useVerifyEmailMfa() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (code: string) => verifyEmailMfa(code),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mfa-status"] });
    },
  });
}
