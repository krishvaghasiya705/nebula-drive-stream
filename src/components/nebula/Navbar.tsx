import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { LogOut, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/useAuth";

export function Navbar() {
  const { user, isAuthenticated, logout, loginUrl } = useAuth();

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-40 w-full"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-nebula blur-md opacity-60 group-hover:opacity-100 transition" />
            <div className="relative grid h-9 w-9 place-items-center rounded-full gradient-nebula animate-gradient">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
          </div>
          <span className="font-display text-xl font-bold tracking-tight">
            Nebula<span className="text-gradient-nebula">Drop</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1 rounded-full glass px-2 py-1">
          <Link
            to="/"
            className="rounded-full px-4 py-1.5 text-sm text-muted-foreground hover:text-foreground transition"
            activeProps={{ className: "rounded-full px-4 py-1.5 text-sm text-foreground bg-white/5" }}
            activeOptions={{ exact: true }}
          >
            Home
          </Link>
          <Link
            to="/dashboard"
            className="rounded-full px-4 py-1.5 text-sm text-muted-foreground hover:text-foreground transition"
            activeProps={{ className: "rounded-full px-4 py-1.5 text-sm text-foreground bg-white/5" }}
          >
            Dashboard
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          {isAuthenticated && user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 rounded-full glass px-2 py-1.5 hover:border-nebula transition">
                  {user.picture ? (
                    <img src={user.picture} alt="" className="h-7 w-7 rounded-full" />
                  ) : (
                    <div className="h-7 w-7 rounded-full gradient-nebula" />
                  )}
                  <span className="hidden sm:inline pr-2 text-sm">{user.name}</span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="glass-strong">
                <DropdownMenuLabel>
                  <div className="flex flex-col">
                    <span className="text-sm">{user.name}</span>
                    <span className="text-xs text-muted-foreground">{user.email}</span>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => logout()} className="cursor-pointer">
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <a href={loginUrl}>
              <Button variant="nebula" size="sm">
                Connect Google
              </Button>
            </a>
          )}
        </div>
      </div>
    </motion.header>
  );
}
