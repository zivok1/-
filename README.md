import { createFileRoute } from "@tanstack/react-router";
import { Heart, MessageCircle, FileText, Sparkles } from "lucide-react";
import { NOTIFICATIONS, type Notification } from "@/lib/mock-data";

export const Route = createFileRoute("/notifications")({
  component: NotificationsPage,
  head: () => ({
    meta: [
      { title: "התראות — השכונה" },
      { name: "description", content: "כל מה שקורה בקהילה — תגובות, לייקים ופוסטים חדשים." },
    ],
  }),
});

const ICONS: Record<Notification["type"], typeof Heart> = {
  like: Heart,
  comment: MessageCircle,
  post: FileText,
  digest: Sparkles,
};

const TONES: Record<Notification["type"], string> = {
  like: "bg-pink-100 text-pink-700",
  comment: "bg-blue-100 text-blue-700",
  post: "bg-emerald-100 text-emerald-700",
  digest: "bg-amber-100 text-amber-700",
};

function NotificationsPage() {
  return (
    <div className="space-y-4 px-3 pt-3 md:px-0">
      <header>
        <h1 className="text-2xl font-extrabold tracking-tight">התראות</h1>
        <p className="text-sm text-muted-foreground">הפעילות שלך בשכונה.</p>
      </header>

      <ul className="overflow-hidden rounded-3xl border border-border/70 bg-card shadow-sm">
        {NOTIFICATIONS.map((n, i) => {
          const Icon = ICONS[n.type];
          return (
            <li
              key={n.id}
              className={`flex items-start gap-3 p-4 ${i !== 0 ? "border-t border-border/60" : ""} ${
                !n.read ? "bg-primary-soft/30" : ""
              }`}
            >
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${TONES[n.type]}`}>
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm leading-snug">{n.text}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{n.timeAgo}</p>
              </div>
              {!n.read && <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
