import { useState } from "react";
import { Image as ImageIcon, Send } from "lucide-react";
import { CATEGORIES, type Category } from "@/lib/mock-data";
import { useAuth } from "@/hooks/use-auth";
import { createPost } from "@/lib/posts";

export function ComposeBox({ onPosted }: { onPosted?: () => void }) {
  const { user, profile } = useAuth();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [cat, setCat] = useState<Category>("general");
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (!user || !text.trim()) return;
    setBusy(true);
    const { error } = await createPost(user.id, text.trim(), cat);
    setBusy(false);
    if (!error) {
      setOpen(false);
      setText("");
      setCat("general");
      onPosted?.();
    }
  };

  return (
    <div className="rounded-3xl border border-border/70 bg-card p-3 shadow-sm">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex w-full items-center gap-3 rounded-2xl bg-muted/60 px-4 py-3 text-right text-muted-foreground transition hover:bg-muted"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-soft text-lg">
            {profile?.avatar ?? "✍️"}
          </span>
          <span className="text-sm">מה קורה בשכונה? שתפו את השכנים…</span>
        </button>
      ) : (
        <div className="space-y-3">
          <textarea
            autoFocus
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="כתבו משהו לקהילה…"
            rows={3}
            className="w-full resize-none rounded-2xl border border-border bg-background p-3 text-[15px] outline-none focus:border-primary"
          />
          <div className="flex gap-1.5 overflow-x-auto scrollbar-hide">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                onClick={() => setCat(c.id)}
                className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                  cat === c.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground hover:bg-muted"
                }`}
              >
                {c.emoji} {c.label}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              className="flex items-center gap-1.5 rounded-full px-3 py-2 text-sm text-muted-foreground hover:bg-muted"
            >
              <ImageIcon className="h-4 w-4" />
              תמונה
            </button>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setOpen(false);
                  setText("");
                }}
                className="rounded-full px-4 py-2 text-sm text-muted-foreground hover:bg-muted"
              >
                ביטול
              </button>
              <button
                disabled={!text.trim() || busy}
                onClick={submit}
                className="flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-50"
              >
                <Send className="h-4 w-4 ltr-flip" />
                {busy ? "מפרסם…" : "פרסום"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
