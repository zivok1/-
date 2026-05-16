import { supabase } from "@/integrations/supabase/client";
import type { Category } from "@/lib/mock-data";

export type DBPost = {
  id: string;
  user_id: string;
  category: Category;
  text: string;
  image: string | null;
  pinned: boolean;
  created_at: string;
  author?: {
    display_name: string;
    avatar: string;
    street: string | null;
    verified: boolean;
  } | null;
  likes_count: number;
  comments_count: number;
  liked_by_me: boolean;
};

export function timeAgo(iso: string): string {
  const d = new Date(iso).getTime();
  const diff = Math.max(0, Date.now() - d) / 1000;
  if (diff < 60) return "כעת";
  if (diff < 3600) return `לפני ${Math.floor(diff / 60)} דק׳`;
  if (diff < 86400) return `לפני ${Math.floor(diff / 3600)} שעות`;
  if (diff < 86400 * 2) return "אתמול";
  return `לפני ${Math.floor(diff / 86400)} ימים`;
}

export async function fetchPosts(currentUserId: string | null): Promise<DBPost[]> {
  const { data: posts, error } = await supabase
    .from("posts")
    .select("id, user_id, category, text, image, pinned, created_at, profiles:profiles!posts_user_id_fkey(display_name, avatar, street, verified)")
    .order("pinned", { ascending: false })
    .order("created_at", { ascending: false })
    .limit(100);

  if (error) {
    // fallback without join (in case FK relation name differs)
    const { data: simple } = await supabase
      .from("posts")
      .select("id, user_id, category, text, image, pinned, created_at")
      .order("pinned", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(100);
    return enrich(simple ?? [], currentUserId);
  }
  return enrich(posts ?? [], currentUserId);
}

async function enrich(
  rows: Array<Record<string, unknown>>,
  currentUserId: string | null,
): Promise<DBPost[]> {
  if (rows.length === 0) return [];
  const ids = rows.map((r) => r.id as string);
  const userIds = Array.from(new Set(rows.map((r) => r.user_id as string)));

  const [{ data: likes }, { data: profs }] = await Promise.all([
    supabase.from("post_likes").select("post_id, user_id").in("post_id", ids),
    supabase.from("profiles").select("id, display_name, avatar, street, verified").in("id", userIds),
  ]);

  const profMap = new Map((profs ?? []).map((p) => [p.id as string, p]));
  const likeCount = new Map<string, number>();
  const likedByMe = new Set<string>();
  (likes ?? []).forEach((l) => {
    likeCount.set(l.post_id as string, (likeCount.get(l.post_id as string) ?? 0) + 1);
    if (currentUserId && l.user_id === currentUserId) likedByMe.add(l.post_id as string);
  });

  return rows.map((r) => {
    const author = (r as any).profiles ?? profMap.get(r.user_id as string) ?? null;
    return {
      id: r.id as string,
      user_id: r.user_id as string,
      category: (r.category as Category) ?? "general",
      text: r.text as string,
      image: (r.image as string | null) ?? null,
      pinned: Boolean(r.pinned),
      created_at: r.created_at as string,
      author: author
        ? {
            display_name: author.display_name ?? "שכן/ה",
            avatar: author.avatar ?? "🙂",
            street: author.street ?? null,
            verified: Boolean(author.verified),
          }
        : null,
      likes_count: likeCount.get(r.id as string) ?? 0,
      comments_count: 0,
      liked_by_me: likedByMe.has(r.id as string),
    };
  });
}

export async function createPost(userId: string, text: string, category: Category) {
  return supabase.from("posts").insert({ user_id: userId, text, category });
}

export async function toggleLike(postId: string, userId: string, currentlyLiked: boolean) {
  if (currentlyLiked) {
    return supabase.from("post_likes").delete().eq("post_id", postId).eq("user_id", userId);
  }
  return supabase.from("post_likes").insert({ post_id: postId, user_id: userId });
}
