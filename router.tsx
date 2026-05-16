// src/components/help-board.tsx
// Displays open help requests with offer toggle.
// Drop this inside the home feed above the posts section.

import { useState, useEffect } from "react";
import { HandHelping, MapPin, AlertCircle } from "lucide-react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { fetchHelpRequests, toggleHelpOffer } from "@/lib/community";
import type { HelpRequestWithCount } from "@/integrations/supabase/community-types";
import { timeAgo } from "@/lib/posts";

export function HelpBoard() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: requests = [] } = useQuery({
    queryKey: ["help-requests", user?.id ?? null],
    queryFn: () => fetchHelpRequests(user?.id ?? null, "open"),
    select: (res) => res.data ?? [],
  });

  useEffect(() => {
    const channel = supabase
      .channel("help-board")
      .on("postgres_changes", { event: "*", schema: "public", table: "help_requests" }, () =>
        queryClient.invalidateQueries({ queryKey: ["help-requests"] }),
      )
      .on("postgres_changes", { event: "*", schema: "public", table: "help_offers" }, () =>
        queryClient.invalidateQueries({ queryKey: ["help-requests"] }),
      )
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [queryClient]);

  if (requests.length === 0) return null;

  return (
    <section className="space-y-3">
      <div className="flex items-center gap-2">
        <HandHelping className="h-4 w-4 text-success" />
        <h2 className="text-sm font-bold">בקשות עזרה פתוחות</h2>
      </div>
      {requests.slice(0, 3).map((r) => (
        <HelpCard key={r.id} request={r} userId={user?.id ?? null} />
      ))}
    </section>
  );
}

function HelpCard({
  request,
  userId,
}: {
  request: HelpRequestWithCount;
  userId: string | null;
}) {
  const [optimistic, setOptimistic] = useState<{ offered: boolean; count: number } | null>(null);
  const offered = optimistic?.offered ?? request.offered_by_me;
  const count   = optimistic?.count   ?? request.offer_count;

  const onOffer = async () => {
    if (!userId) return;
    const next = !offered;
    setOptimistic({ offered: next, count: count + (next ? 1 : -1) });
    const { error } = await toggleHelpOffer(request.id, userId, offered);
    if (error) setOptimistic({ offered, count }); // rollback
  };

  return (
    <article
      className={`rounded-3xl border p-4 shadow-sm ${
        request.urgency === "urgent"
          ? "border-destructive/40 bg-destructive/5"
          : "border-success/40 bg-success/5"
      }`}
    >
      <div className="mb-2 flex items-start justify-between gap-2">
        <h3 className="text-sm font-bold">{request.title}</h3>
        {request.urgency === "urgent" && (
          <span className="flex shrink-0 items-center gap-1 rounded-full bg-destructive/10 px-2.5 py-1 text-xs font-semibold text-destructive">
            <AlertCircle className="h-3 w-3" />
            דחוף
          </span>
        )}
      </div>

      <p className="mb-3 text-sm leading-relaxed text-muted-foreground">
        {request.description}
      </p>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <span>{request.avatar}</span>
          <span>{request.display_name}</span>
        </span>
        {request.street && (
          <span className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            {request.street}
          </span>
        )}
        <span>{timeAgo(request.created_at)}</span>
        {count > 0 && (
          <span className="font-semibold text-success">
            {count} {count === 1 ? "שכן מוכן לעזור" : "שכנים מוכנים לעזור"}
          </span>
        )}
      </div>

      <button
        onClick={onOffer}
        disabled={!userId || userId === request.user_id}
        className={`mt-3 w-full rounded-2xl py-2.5 text-sm font-semibold transition ${
          offered
            ? "bg-success/20 text-success hover:bg-success/30"
            : "bg-success text-success-foreground hover:bg-success/90"
        } disabled:opacity-40`}
      >
        {offered ? "✓ הצעת עזרה נשלחה" : "אני יכול/ה לעזור"}
      </button>
    </article>
  );
}
