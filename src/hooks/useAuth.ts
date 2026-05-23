import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, ApiError, isApiConfigured } from "@/lib/api";

export function useAuth() {
  const qc = useQueryClient();

  const query = useQuery({
    queryKey: ["auth", "me"],
    queryFn: api.getMe,
    enabled: isApiConfigured,
    retry: false,
    staleTime: 60_000,
  });

  const logout = useMutation({
    mutationFn: api.logout,
    onSuccess: () => qc.setQueryData(["auth", "me"], { authenticated: false, user: null }),
  });

  return {
    user: query.data?.user ?? null,
    isAuthenticated: query.data?.authenticated ?? false,
    isLoading: query.isLoading,
    error: query.error as ApiError | null,
    refetch: query.refetch,
    logout: logout.mutate,
    loginUrl: api.loginUrl(),
  };
}
