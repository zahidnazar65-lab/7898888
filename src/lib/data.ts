import { supabase } from './supabase';
import type { Scheme, NewsItem, SiteSetting, Application } from './supabase';

export async function fetchPublishedSchemes(): Promise<Scheme[]> {
  const { data, error } = await supabase
    .from('schemes')
    .select('*')
    .eq('is_published', true)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function fetchFeaturedScheme(): Promise<Scheme | null> {
  const { data, error } = await supabase
    .from('schemes')
    .select('*')
    .eq('is_published', true)
    .eq('is_featured', true)
    .order('sort_order', { ascending: true })
    .limit(1)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function fetchPublishedNews(): Promise<NewsItem[]> {
  const { data, error } = await supabase
    .from('news')
    .select('*')
    .eq('is_published', true)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function fetchSiteSettings(): Promise<Record<string, string>> {
  const { data, error } = await supabase.from('site_settings').select('key, value');
  if (error) throw error;
  const map: Record<string, string> = {};
  (data as SiteSetting[] | null)?.forEach((s) => {
    map[s.key] = s.value;
  });
  return map;
}

export async function submitApplication(input: {
  full_name: string;
  mobile_number: string;
  payment_method: 'JazzCash' | 'Easypaisa';
  wallet_account_name: string;
  wallet_number: string;
  scheme_id?: string | null;
}): Promise<Application> {
  const { data, error } = await supabase.rpc('submit_application', {
    p_full_name: input.full_name,
    p_mobile_number: input.mobile_number,
    p_payment_method: input.payment_method,
    p_wallet_account_name: input.wallet_account_name,
    p_wallet_number: input.wallet_number,
    p_scheme_id: input.scheme_id ?? null,
  });
  if (error) throw error;
  return data as Application;
}

export async function incrementShareCount(applicationId: string): Promise<void> {
  const { error } = await supabase.rpc('increment_share_count', { app_id: applicationId });
  if (error) {
    // Fallback: read and update
    const { data } = await supabase
      .from('applications')
      .select('shared_count')
      .eq('id', applicationId)
      .maybeSingle();
    const current = data?.shared_count ?? 0;
    await supabase
      .from('applications')
      .update({ shared_count: current + 1 })
      .eq('id', applicationId);
  }
}

export async function checkApplicationStatus(mobile: string) {
  const { data, error } = await supabase.rpc('get_application_status', {
    p_mobile: mobile,
  });
  if (error) throw error;
  return data as {
    id: string;
    full_name: string;
    payment_method: string;
    wallet_account_name: string;
    wallet_number: string;
    application_status: string;
    payment_status: string;
    created_at: string;
  }[];
}
