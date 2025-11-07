import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Competition {
  id: string;
  name: string;
  confederation: string;
  country: string;
  tier: string;
  total_games: number;
  games_per_date: string;
  official_source: string;
  soccerway: string;
  dsg: string;
  start_date: string;
  end_date: string;
  checklist_dates_reviewed?: boolean;
  checklist_info_reviewed?: boolean;
  checklist_links_reviewed?: boolean;
  checklist_logos_reviewed?: boolean;
  created_at?: string;
  updated_at?: string;
}
