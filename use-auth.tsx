import { Link } from "@tanstack/react-router";
import { Home, ShoppingBag, Wrench, CalendarDays, User, Plus } from "lucide-react";

const items = [
  { to: "/" as const, label: "בית", icon: Home },
  { to: "/marketplace" as const, label: "יד שניה", icon: ShoppingBag },
  { to: "/services" as const, label: "שירותים", icon: Wrench },
  { to: "/events" as const, label: "אירועים", icon: CalendarDays },
  { to: "/profile" as const, label: "פרופיל", icon: User },
];

export function BottomNav() {
  return (
    <>
      {/* Floating compose button */}
      <Link
        to="/"
        aria-label="פוסט חדש"
        className="fixed bottom-20 left-1/2 z-40 -translate-x-1/2 md:hidden"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 ring-4 ring-background transition active:scale-95">
          <Plus className="h-7 w-7" />
        </span>
      </Link>

      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-border/60 bg-background/95 backdrop-blur-md md:hidden">
        <ul className="mx-auto flex max-w-2xl items-stretch justify-around px-2 pb-[env(safe-area-inset-bottom)] pt-1.5">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.to} className="flex-1">
                <Link
                  to={item.to}
                  className="flex flex-col items-center gap-0.5 rounded-xl px-2 py-1.5 text-[11px] font-medium text-muted-foreground transition"
                  activeOptions={{ exact: true }}
                  activeProps={{ className: "text-primary" }}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
