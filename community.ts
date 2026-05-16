// src/integrations/supabase/community-types.ts
// Types for the new community tables: events, event_rsvps, help_requests, help_offers

export type HelpUrgency = "urgent" | "normal";
export type HelpStatus  = "open"   | "resolved";

// ----------------------------------------------------------------
// Raw DB rows (match table schema exactly)
// ----------------------------------------------------------------

export type DBEvent = {
  id:          string;
  user_id:     string;
  title:       string;
  description: string | null;
  emoji:       string;
  date_label:  string;
  event_date:  string | null;   // ISO date string
  time_label:  string;
  location:    string;
  created_at:  string;
};

export type DBEventRsvp = {
  event_id:   string;
  user_id:    string;
  created_at: string;
};

export type DBHelpRequest = {
  id:          string;
  user_id:     string;
  title:       string;
  description: string;
  urgency:     HelpUrgency;
  status:      HelpStatus;
  created_at:  string;
  resolved_at: string | null;
};

export type DBHelpOffer = {
  id:              string;
  help_request_id: string;
  user_id:         string;
  message:         string | null;
  created_at:      string;
};

// ----------------------------------------------------------------
// Enriched view rows (what the app actually uses)
// ----------------------------------------------------------------

export type EventWithCount = DBEvent & {
  rsvp_count:   number;
  going_by_me:  boolean;   // filled client-side
  display_name: string;
  avatar:       string;
  verified:     boolean;
};

export type HelpRequestWithCount = DBHelpRequest & {
  offer_count:    number;
  offered_by_me:  boolean;  // filled client-side
  display_name:   string;
  avatar:         string;
  street:         string | null;
  verified:       boolean;
};

// ----------------------------------------------------------------
// Inserts (what we send to Supabase)
// ----------------------------------------------------------------

export type NewEvent = {
  user_id:     string;
  title:       string;
  description?: string;
  emoji:       string;
  date_label:  string;
  event_date?: string;
  time_label:  string;
  location:    string;
};

export type NewHelpRequest = {
  user_id:     string;
  title:       string;
  description: string;
  urgency?:    HelpUrgency;
};
