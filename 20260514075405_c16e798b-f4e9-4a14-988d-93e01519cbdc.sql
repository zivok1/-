import { createFileRoute, useNavigate, useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { useAuth } from "@/hooks/use-auth";

export const Route = createFileRoute("/auth")({
  component: AuthPage,
  head: () => ({
    meta: [{ title: "השכונה — כניסה / הרשמה" }],
  }),
});

function AuthPage() {
  const navigate = useNavigate();
  const router = useRouter();
  const { user, loading } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [street, setStreet] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && user) navigate({ to: "/" });
  }, [user, loading, navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setBusy(true);
    try {
      if (mode === "signup") {
        const redirectTo = `${window.location.origin}/`;
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: redirectTo,
            data: { display_name: name || email.split("@")[0] },
          },
        });
        if (error) throw error;
        if (data.session) {
          // patch street if provided
          if (street && data.user) {
            await supabase.from("profiles").update({ street }).eq("id", data.user.id);
          }
          router.invalidate();
          navigate({ to: "/" });
        } else {
          setInfo("שלחנו קישור אימות לאימייל שלך 📨");
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.invalidate();
        navigate({ to: "/" });
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "אירעה שגיאה";
      setError(translateError(msg));
    } finally {
      setBusy(false);
    }
  };

  const google = async () => {
    setError(null);
    setBusy(true);
    try {
      const result = await lovable.auth.signInWithOAuth("google", {
        redirect_uri: window.location.origin,
      });
      if (result.error) throw new Error(result.error.message ?? "Google sign-in failed");
      if (result.redirected) return;
      navigate({ to: "/" });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Google sign-in failed");
      setBusy(false);
    }
  };

  return (
    <div className="px-4 pt-6">
      <div className="mx-auto max-w-md">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-3xl gradient-warm text-2xl shadow-md">
            🏘️
          </div>
          <h1 className="text-2xl font-extrabold">ברוכים הבאים לשכונה</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            הצטרפו לקהילת השכנים שלכם
          </p>
        </div>

        <div className="rounded-3xl border border-border/70 bg-card p-5 shadow-sm">
          <div className="mb-4 grid grid-cols-2 gap-1 rounded-full bg-muted p-1 text-sm font-semibold">
            <button
              type="button"
              onClick={() => setMode("signin")}
              className={`rounded-full py-2 transition ${mode === "signin" ? "bg-background shadow text-foreground" : "text-muted-foreground"}`}
            >
              כניסה
            </button>
            <button
              type="button"
              onClick={() => setMode("signup")}
              className={`rounded-full py-2 transition ${mode === "signup" ? "bg-background shadow text-foreground" : "text-muted-foreground"}`}
            >
              הרשמה
            </button>
          </div>

          <form onSubmit={submit} className="space-y-3">
            {mode === "signup" && (
              <>
                <Field label="שם תצוגה" value={name} onChange={setName} placeholder="איך נקרא לך?" />
                <Field label="רחוב (אופציונלי)" value={street} onChange={setStreet} placeholder="רחוב הרצל" />
              </>
            )}
            <Field label="אימייל" type="email" value={email} onChange={setEmail} placeholder="you@example.com" required />
            <Field label="סיסמה" type="password" value={password} onChange={setPassword} placeholder="לפחות 6 תווים" required />

            {error && (
              <div className="rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</div>
            )}
            {info && (
              <div className="rounded-xl bg-accent/15 px-3 py-2 text-sm text-foreground">{info}</div>
            )}

            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-full bg-primary py-3 text-sm font-bold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-50"
            >
              {busy ? "רגע…" : mode === "signin" ? "כניסה" : "צור חשבון"}
            </button>
          </form>

          <div className="my-4 flex items-center gap-3 text-xs text-muted-foreground">
            <div className="h-px flex-1 bg-border" />
            או
            <div className="h-px flex-1 bg-border" />
          </div>

          <button
            type="button"
            onClick={google}
            disabled={busy}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-border bg-background py-3 text-sm font-semibold transition hover:bg-muted disabled:opacity-50"
          >
            <span className="text-base">🟢</span>
            המשך עם Google
          </button>
        </div>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          בהרשמה אתם מאשרים להיות חלק מקהילת שכונה אדיבה ומכבדת 💛
        </p>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-semibold text-muted-foreground">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-2xl border border-border bg-background px-4 py-2.5 text-sm outline-none transition focus:border-primary"
      />
    </label>
  );
}

function translateError(msg: string): string {
  if (/Invalid login credentials/i.test(msg)) return "אימייל או סיסמה שגויים";
  if (/already registered|already exists/i.test(msg)) return "האימייל כבר רשום, נסו להיכנס";
  if (/Password should be at least/i.test(msg)) return "הסיסמה חייבת להכיל לפחות 6 תווים";
  if (/rate limit/i.test(msg)) return "ניסיונות רבים מדי, נסו שוב בעוד רגע";
  return msg;
}
