import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import { Play } from 'lucide-react';
import VideoAdModal, { canOpenVideoAd } from '@/components/VideoAdModal';
import type { Application } from '@/lib/supabase';

type VideoAdContextValue = {
  openVideoAd: () => void;
};

const VideoAdContext = createContext<VideoAdContextValue>({ openVideoAd: () => {} });

export function useVideoAd() {
  return useContext(VideoAdContext);
}

export function VideoAdProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  const openVideoAd = useCallback(() => {
    if (!canOpenVideoAd()) return;
    setOpen(true);
  }, []);

  return (
    <VideoAdContext.Provider value={{ openVideoAd }}>
      {children}
      <VideoAdModal open={open} onClose={() => setOpen(false)} />
    </VideoAdContext.Provider>
  );
}

type ButtonProps = {
  className?: string;
  label?: string;
};

// Optional video-ad button — plays the VAST ad only on genuine user click.
export function VideoAdButton({ className = '', label = 'ویڈیو اشتہار دیکھیں' }: ButtonProps) {
  const { openVideoAd } = useVideoAd();

  function handleClick() {
    if (!canOpenVideoAd()) return;
    openVideoAd();
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border-2 border-green-200 bg-white text-green-700 font-urdu text-sm font-bold hover:border-green-400 hover:bg-green-50 transition-all ${className}`}
    >
      <Play className="w-4 h-4" />
      {label}
    </button>
  );
}
