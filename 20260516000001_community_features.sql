import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Plus, Search } from "lucide-react";
import { MARKET, userById } from "@/lib/mock-data";

export const Route = createFileRoute("/marketplace")({
  component: Marketplace,
  head: () => ({
    meta: [
      { title: "יד שניה בשכונה — השכונה" },
      { name: "description", content: "קונים, מוכרים ומוסרים בין שכנים: יד שניה במחיר הוגן." },
    ],
  }),
});

function Marketplace() {
  return (
    <div className="space-y-4 px-3 pt-3 md:px-0">
      <header className="space-y-2">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-extrabold tracking-tight">יד שניה</h1>
          <button className="flex items-center gap-1 rounded-full bg-primary px-3.5 py-2 text-sm font-semibold text-primary-foreground shadow-sm">
            <Plus className="h-4 w-4" />
            פריט חדש
          </button>
        </div>
        <p className="text-sm text-muted-foreground">פריטים מהשכנים שלך — קרובים, אמינים והוגנים.</p>
      </header>

      <div className="relative">
        <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          placeholder="חיפוש פריט…"
          className="w-full rounded-2xl border border-border bg-card py-3 pr-10 pl-4 text-sm outline-none focus:border-primary"
        />
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {MARKET.map((item) => {
          const u = userById(item.userId);
          return (
            <article
              key={item.id}
              className="overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm transition hover:shadow-md"
            >
              <div className="flex h-32 items-center justify-center bg-gradient-to-br from-primary-soft to-secondary text-5xl">
                {item.emoji}
              </div>
              <div className="space-y-1.5 p-3">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="truncate text-sm font-bold">{item.title}</h3>
                  <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                    {item.condition}
                  </span>
                </div>
                <p className="line-clamp-1 text-xs text-muted-foreground">{item.description}</p>
                <div className="flex items-center justify-between pt-1">
                  <div className="text-base font-extrabold text-primary">
                    {item.price === 0 ? "למסירה" : `₪${item.price}`}
                  </div>
                  <button
                    aria-label="שיחה"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-soft text-primary transition hover:bg-primary hover:text-primary-foreground"
                  >
                    <MessageCircle className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex items-center gap-1 pt-1 text-[11px] text-muted-foreground">
                  <span>{u.avatar}</span>
                  <span>{u.name}</span>
                  {u.street && <span>• {u.street}</span>}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
