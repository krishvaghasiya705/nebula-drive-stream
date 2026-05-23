import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export function useRecentUploads(enabled = true) {
  return useQuery({
    queryKey: ["uploads"],
    queryFn: api.listUploads,
    enabled,
    refetchInterval: 15_000,
  });
}
