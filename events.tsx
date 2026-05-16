// src/lib/community.ts
// All Supabase queries for: events, event_rsvps, help_requests, help_offers
// Every function returns { data, error } so callers can handle both states.

import { supabase } from "@/integrations/supabase/client";
import type {
  EventWithCount,
  HelpRequestWithCount,
  NewEvent,
  NewHelpRequest,
} from "@/integrations/supabase/community-types";

// ================================================================
// EVENTS
// ================================================================

/** Fetch all events enriched with RSVP count.
 *  Pass currentUserId to get the going_by_me flag. */
export async function fetchEvents(
  currentUserId: string | null,
): Promise<{ data: EventWithCount[] | null; error: unknown }> {
  const { data: events, error } = await supabase
    .from("events_with_count")
    .select("*")
    .order("event_date", { ascending: true, nullsFirst: false })
    .order("created_at", { ascending: false });

  if (error || !events) return { data: null, error };

  if (!currentUserId) {
    return {
      data: events.map((e) => ({ ...e, going_by_me: false })),
      error: null,
    };
  }

  // fetch which events this user has RSVPed to
  const eventIds = events.map((e) => e.id as string);
  const { data: myRsvps } = await supabase
    .from("event_rsvps")
    .select("event_id")
    .eq("user_id", currentUserId)
    .in("event_id", eventIds);

  const mySet = new Set((myRsvps ?? []).map((r) => r.event_id as string));

  return {
    data: events.map((e) => ({
      ...(e as EventWithCount),
      going_by_me: mySet.has(e.id as string),
    })),
    error: null,
  };
}

/** Toggle RSVP: if already going → cancel, else → join. */
export async function toggleRsvp(
  eventId: string,
  userId: string,
  currentlyGoing: boolean,
) {
  if (currentlyGoing) {
    return supabase
      .from("event_rsvps")
      .delete()
      .eq("event_id", eventId)
      .eq("user_id", userId);
  }
  return supabase
    .from("event_rsvps")
    .insert({ event_id: eventId, user_id: userId });
}

/** Create a new event. */
export async function createEvent(payload: NewEvent) {
  return supabase.from("events").insert(payload);
}

/** Mark an event as deleted (only by its creator — RLS enforces this). */
export async function deleteEvent(eventId: string) {
  return supabase.from("events").delete().eq("id", eventId);
}


// ================================================================
// HELP REQUESTS
// ================================================================

/** Fetch open help requests enriched with offer count.
 *  Pass currentUserId to get the offered_by_me flag. */
export async function fetchHelpRequests(
  currentUserId: string | null,
  status: "open" | "resolved" | "all" = "open",
): Promise<{ data: HelpRequestWithCount[] | null; error: unknown }> {
  let query = supabase
    .from("help_requests_with_count")
    .select("*")
    .order("urgency", { ascending: false })   // urgent first
    .order("created_at", { ascending: false });

  if (status !== "all") {
    query = query.eq("status", status);
  }

  const { data: requests, error } = await query;
  if (error || !requests) return { data: null, error };

  if (!currentUserId) {
    return {
      data: requests.map((r) => ({ ...r, offered_by_me: false })),
      error: null,
    };
  }

  const requestIds = requests.map((r) => r.id as string);
  const { data: myOffers } = await supabase
    .from("help_offers")
    .select("help_request_id")
    .eq("user_id", currentUserId)
    .in("help_request_id", requestIds);

  const mySet = new Set(
    (myOffers ?? []).map((o) => o.help_request_id as string),
  );

  return {
    data: requests.map((r) => ({
      ...(r as HelpRequestWithCount),
      offered_by_me: mySet.has(r.id as string),
    })),
    error: null,
  };
}

/** Toggle help offer: if already offered → withdraw, else → offer. */
export async function toggleHelpOffer(
  helpRequestId: string,
  userId: string,
  currentlyOffered: boolean,
  message?: string,
) {
  if (currentlyOffered) {
    return supabase
      .from("help_offers")
      .delete()
      .eq("help_request_id", helpRequestId)
      .eq("user_id", userId);
  }
  return supabase.from("help_offers").insert({
    help_request_id: helpRequestId,
    user_id: userId,
    message: message ?? null,
  });
}

/** Create a new help request. */
export async function createHelpRequest(payload: NewHelpRequest) {
  return supabase.from("help_requests").insert(payload);
}

/** Mark a help request as resolved (only by its creator — RLS enforces this). */
export async function resolveHelpRequest(requestId: string) {
  return supabase
    .from("help_requests")
    .update({ status: "resolved", resolved_at: new Date().toISOString() })
    .eq("id", requestId);
}

/** Fetch the list of helpers who offered to help on a specific request.
 *  Used by the requester to see who volunteered and contact them. */
export async function fetchHelpOffers(helpRequestId: string) {
  return supabase
    .from("help_offers")
    .select(
      "id, user_id, message, created_at, profiles:profiles!help_offers_user_id_fkey(display_name, avatar, street, verified)",
    )
    .eq("help_request_id", helpRequestId)
    .order("created_at", { ascending: true });
}
