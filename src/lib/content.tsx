import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { supabase } from './supabase';
import type { Scheme, NewsItem } from './supabase';
import { fetchPublishedSchemes, fetchPublishedNews } from './data';

interface ContentContextValue {
  schemes: Scheme[];
  news: NewsItem[];
  loading: boolean;
  refresh: () => Promise<void>;
}

const ContentContext = createContext<ContentContextValue | undefined>(undefined);

export function ContentProvider({ children }: { children: ReactNode }) {
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  async function refresh() {
    setLoading(true);
    try {
      const [s, n] = await Promise.all([fetchPublishedSchemes(), fetchPublishedNews()]);
      setSchemes(s);
      setNews(n);
    } catch {
      // ignore — empty state will show
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void refresh();
  }, []);

  // Realtime updates for published content
  useEffect(() => {
    const channel = supabase
      .channel('public-content')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'schemes' }, () => void refresh())
      .on('postgres_changes', { event: '*', schema: 'public', table: 'news' }, () => void refresh())
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, []);

  return (
    <ContentContext.Provider value={{ schemes, news, loading, refresh }}>
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error('useContent must be used within ContentProvider');
  return ctx;
}
