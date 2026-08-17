import { createClient } from '@supabase/supabase-js';

// Default to Kenan & Sidra's Supabase instance
const DEFAULT_URL = 'https://jlxqfhcauubdbwsmszbl.supabase.co';
const DEFAULT_KEY = 'sb_publishable_MkUmEayKB982OxSklFHeuA_AjHeeSsT';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || DEFAULT_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || DEFAULT_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

const LOCAL_STORAGE_KEY = 'kenan_sidra_all_guests';

// 1. Fetch All RSVPs from Supabase Cloud
export async function getRSVPs() {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('rsvps')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Supabase getRSVPs error:', error);
      } else if (data) {
        // Map database columns to app schema
        const mapped = data.map((item) => ({
          id: item.id,
          fullName: item.full_name,
          attending: item.attending ? 'yes' : 'no',
          guestCount: item.guest_count || 1,
          dietary: item.dietary || 'None',
          message: item.message || '',
          ticketCode: item.ticket_code,
          submittedAt: item.created_at,
          checkedIn: Boolean(item.checked_in),
        }));
        // Cache to localStorage
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(mapped));
        return mapped;
      }
    } catch (e) {
      console.warn('Supabase fetch exception, using cache:', e);
    }
  }

  // Fallback from localStorage
  try {
    const cached = localStorage.getItem(LOCAL_STORAGE_KEY);
    return cached ? JSON.parse(cached) : [];
  } catch (e) {
    return [];
  }
}

// 2. Submit new RSVP to Supabase Cloud
export async function saveRSVP(entry) {
  let savedEntry = { ...entry };

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('rsvps')
        .insert([
          {
            full_name: entry.fullName,
            attending: entry.attending === 'yes',
            guest_count: entry.attending === 'yes' ? parseInt(entry.guestCount, 10) : 0,
            dietary: entry.dietary || 'None',
            message: entry.message || '',
            ticket_code: entry.ticketCode,
            checked_in: false,
          },
        ])
        .select()
        .single();

      if (error) {
        console.error('Supabase saveRSVP error:', error);
      } else if (data) {
        savedEntry.id = data.id;
        savedEntry.submittedAt = data.created_at;
      }
    } catch (e) {
      console.warn('Supabase insert exception, saving to local cache:', e);
    }
  }

  // Update local cache
  try {
    const existing = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
    const updated = [savedEntry, ...existing.filter((g) => g.ticketCode !== savedEntry.ticketCode)];
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {}

  return savedEntry;
}

// 3. Toggle check-in status (door entry)
export async function toggleCheckInStatus(id, checkedIn) {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase
        .from('rsvps')
        .update({ checked_in: checkedIn })
        .eq('id', id);
    } catch (e) {
      console.warn('Supabase update error:', e);
    }
  }

  try {
    const existing = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
    const updated = existing.map((g) => (g.id === id ? { ...g, checkedIn } : g));
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    return [];
  }
}

// 4. Delete RSVP
export async function deleteRSVPEntry(id) {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('rsvps').delete().eq('id', id);
    } catch (e) {
      console.warn('Supabase delete error:', e);
    }
  }

  try {
    const existing = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
    const updated = existing.filter((g) => g.id !== id);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    return [];
  }
}
