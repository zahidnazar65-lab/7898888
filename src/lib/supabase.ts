import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

export interface Scheme {
  id: string;
  title: string;
  title_ur: string | null;
  description: string;
  description_ur: string | null;
  image_url: string | null;
  eligibility: string;
  eligibility_ur: string | null;
  amount: string | null;
  application_link: string | null;
  category: string;
  is_published: boolean;
  is_featured: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface NewsItem {
  id: string;
  title: string;
  title_ur: string | null;
  body: string;
  body_ur: string | null;
  image_url: string | null;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface Application {
  id: string;
  full_name: string;
  mobile_number: string;
  payment_method: 'JazzCash' | 'Easypaisa';
  wallet_account_name: string;
  wallet_number: string;
  scheme_id: string | null;
  application_status: 'submitted' | 'under_review' | 'approved' | 'rejected';
  payment_status: 'pending' | 'paid' | 'failed';
  admin_notes: string;
  shared_count: number;
  created_at: string;
  updated_at: string;
}

export interface SiteSetting {
  id: string;
  key: string;
  value: string;
  updated_at: string;
}
