import { useState } from "react";
import { Check, FolderPlus, Folder, Loader2, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { useFolders } from "@/hooks/useFolders";
import type { FolderTarget } from "@/lib/types";

interface Props {
  value: FolderTarget | null;
  onChange: (target: FolderTarget) => void;
  enabled: boolean;
}

export function FolderPicker({ value, onChange, enabled }: Props) {
  const [mode, setMode] = useState<"existing" | "new">("existing");
  const [search, setSearch] = useState("");
  const [newName, setNewName] = useState("");

  const { data, isLoading, error } = useFolders(search, enabled && mode === "existing");

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2 p-1 rounded-xl glass">
        <button
          type="button"
          onClick={() => setMode("existing")}
          className={cn(
            "flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium transition",
            mode === "existing"
              ? "gradient-nebula text-white shadow-[0_0_20px_oklch(0.65_0.25_295/40%)]"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          <Folder className="h-4 w-4" />
          Existing folder
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("new");
            if (newName.trim()) onChange({ mode: "new", folderName: newName.trim() });
          }}
          className={cn(
            "flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium transition",
            mode === "new"
              ? "gradient-nebula text-white shadow-[0_0_20px_oklch(0.65_0.25_295/40%)]"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          <FolderPlus className="h-4 w-4" />
          New folder
        </button>
      </div>

      {mode === "new" ? (
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-wider text-muted-foreground">
            New folder name
          </label>
          <Input
            value={newName}
            onChange={(e) => {
              setNewName(e.target.value);
              if (e.target.value.trim()) {
                onChange({ mode: "new", folderName: e.target.value.trim() });
              }
            }}
            placeholder="e.g. Reels Archive"
            disabled={!enabled}
            className="bg-white/5 border-white/10 h-11"
          />
        </div>
      ) : (
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search your Drive folders…"
              disabled={!enabled}
              className="pl-9 bg-white/5 border-white/10 h-11"
            />
          </div>

          <div className="max-h-56 overflow-y-auto rounded-xl glass divide-y divide-white/5">
            {!enabled ? (
              <div className="p-6 text-center text-sm text-muted-foreground">
                Connect Google to view your folders.
              </div>
            ) : isLoading ? (
              <div className="p-6 flex items-center justify-center text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                Loading folders…
              </div>
            ) : error ? (
              <div className="p-6 text-center text-sm text-destructive">
                Could not load folders.
              </div>
            ) : !data?.folders.length ? (
              <div className="p-6 text-center text-sm text-muted-foreground">
                No folders found.
              </div>
            ) : (
              data.folders.map((f) => {
                const selected =
                  value?.mode === "existing" && value.folderId === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() =>
                      onChange({ mode: "existing", folderId: f.id, folderName: f.name })
                    }
                    className={cn(
                      "w-full flex items-center justify-between gap-3 px-4 py-3 text-left transition",
                      "hover:bg-white/5",
                      selected && "bg-nebula/20",
                    )}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Folder className="h-4 w-4 shrink-0 text-cyan-glow" />
                      <span className="truncate text-sm">{f.name}</span>
                    </div>
                    {selected && <Check className="h-4 w-4 text-cyan-glow shrink-0" />}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
