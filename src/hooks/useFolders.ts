import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

export function useFolders(search?: string, enabled = true) {
  return useQuery({
    queryKey: ["drive", "folders", search ?? ""],
    queryFn: () => api.listFolders(search),
    enabled,
    staleTime: 30_000,
  });
}

export function useCreateFolder() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (name: string) => api.createFolder(name),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["drive", "folders"] }),
  });
}
