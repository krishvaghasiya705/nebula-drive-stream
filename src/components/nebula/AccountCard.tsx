import { CheckCircle2, AlertCircle } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export function AccountCard() {
  const { user, isAuthenticated } = useAuth();
  return (
    <div className="rounded-3xl glass p-6">
      <h3 className="font-display font-bold mb-4">Google account</h3>
      {isAuthenticated && user ? (
        <div className="flex items-center gap-3">
          {user.picture ? (
            <img src={user.picture} alt="" className="h-12 w-12 rounded-full ring-2 ring-nebula/40" />
          ) : (
            <div className="h-12 w-12 rounded-full gradient-nebula" />
          )}
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium truncate">{user.name}</p>
            <p className="text-xs text-muted-foreground truncate">{user.email}</p>
          </div>
          <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
        </div>
      ) : (
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <AlertCircle className="h-5 w-5 text-amber-400" />
          Not connected
        </div>
      )}
    </div>
  );
}
