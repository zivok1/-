import { Link, useNavigate } from "@tanstack/react-router";
import { Bell, Search, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

export function TopBar() {
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-2xl items-center justify-between gap-3 px-4 md:max-w-3xl">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl gradient-warm text-lg shadow-sm">
            🏘️
          </div>
          <div className="leading-tight">
            <div className="text-base font-extrabold tracking-tight">השכונה</div>
            <div className="text-[11px] text-muted-foreground">
              {profile?.display_name ? `שלום ${profile.display_name}` : "קהילת השכונה שלך"}
            </div>
          </div>
        </Link>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="חיפוש"
            className="flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground"
          >
            <Search className="h-5 w-5" />
          </button>
          <Link
            to="/notifications"
            aria-label="התראות"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary" />
          </Link>
          {user && (
            <button
              type="button"
              aria-label="התנתקות"
              onClick={async () => {
                await signOut();
                navigate({ to: "/auth" });
              }}
              className="flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground"
            >
              <LogOut className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
