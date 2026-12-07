import { useEffect, useRef, useState, useCallback } from 'react';
import { X, Loader2, AlertCircle } from 'lucide-react';

// HilltopAds VAST ad tag — do not modify. Requests go through the project's
// own relay (supabase/functions/vast-proxy), which presents a browser
// user-agent and returns the VAST XML with CORS headers. The ad server
// returns 404 to some non-browser clients, so direct browser fetches can
// stall — the relay fixes that and adds a server-side timeout.
const VAST_PROXY_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/vast-proxy`;
const VAST_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

// Hard client-side timeout for the VAST request + media resolution.
const LOAD_TIMEOUT_MS = 12000;
// Frequency limit: at most one ad request every 3 minutes across the whole site.
const AD_COOLDOWN_MS = 3 * 60 * 1000;
let lastAdOpenedAt = 0;

export function canOpenVideoAd(): boolean {
  return Date.now() - lastAdOpenedAt > AD_COOLDOWN_MS;
}

type VastMediaFile = {
  url: string;
  type: string;
  width: number;
};

type ParsedVast = {
  mediaFiles: VastMediaFile[];
  impressionUrl: string | null;
  clickThroughUrl: string | null;
};

function pickMediaFile(files: VastMediaFile[]): VastMediaFile | null {
  if (files.length === 0) return null;
  const mp4 = files.filter((f) => f.type.includes('mp4'));
  const pool = mp4.length > 0 ? mp4 : files;
  const sorted = [...pool].sort((a, b) => {
    // Prefer a mid-resolution rendition that works well on mobile and desktop.
    const score = (w: number) => (w >= 640 && w <= 960 ? 0 : Math.abs(720 - w));
    return score(a.width) - score(b.width);
  });
  return sorted[0];
}

async function loadVastAd(): Promise<ParsedVast> {
  const res = await fetch(VAST_PROXY_URL, {
    headers: {
      Authorization: `Bearer ${VAST_ANON_KEY}`,
      Accept: 'application/xml, text/xml, */*',
    },
  });
  if (!res.ok) throw new Error(`vast_http_${res.status}`);
  const text = await res.text();
  const doc = new DOMParser().parseFromString(text, 'text/xml');
  if (doc.querySelector('parsererror')) throw new Error('vast_parse_error');

  const mediaFiles: VastMediaFile[] = Array.from(doc.querySelectorAll('Linear MediaFile')).map((mf) => ({
    url: mf.textContent?.trim() || '',
    type: mf.getAttribute('type') || 'video/mp4',
    width: parseInt(mf.getAttribute('width') || '0', 10) || 640,
  }));

  const impressionNode = doc.querySelector('InLine > Impression');
  const clickNode = doc.querySelector('Linear VideoClicks ClickThrough');

  return {
    mediaFiles,
    impressionUrl: impressionNode?.textContent?.trim() || null,
    clickThroughUrl: clickNode?.textContent?.trim() || null,
  };
}

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function VideoAdModal({ open, onClose }: Props) {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error' | 'unavailable'>('loading');
  const [mediaUrl, setMediaUrl] = useState<string>('');
  const [clickThrough, setClickThrough] = useState<string | null>(null);
  const [impressionUrl, setImpressionUrl] = useState<string | null>(null);
  const impressionFiredRef = useRef(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const applyParsed = useCallback((parsed: ParsedVast) => {
    const file = pickMediaFile(parsed.mediaFiles);
    if (!file || !file.url) {
      setStatus('unavailable');
      return;
    }
    setMediaUrl(file.url);
    setClickThrough(parsed.clickThroughUrl);
    setImpressionUrl(parsed.impressionUrl);
    setStatus('ready');
  }, []);

  // Nothing is rendered and nothing is requested until `open` becomes true —
  // i.e. only after a genuine click on a designated ad button.
  useEffect(() => {
    if (!open) return;

    let cancelled = false;
    const timeoutId = setTimeout(() => {
      if (!cancelled) setStatus((s) => (s === 'loading' ? 'error' : s));
    }, LOAD_TIMEOUT_MS);

    setStatus('loading');
    setMediaUrl('');
    setClickThrough(null);
    setImpressionUrl(null);
    impressionFiredRef.current = false;
    lastAdOpenedAt = Date.now();

    loadVastAd()
      .then((parsed) => {
        if (cancelled) return;
        clearTimeout(timeoutId);
        applyParsed(parsed);
      })
      .catch(() => {
        if (cancelled) return;
        clearTimeout(timeoutId);
        setStatus('error');
      });

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, [open, applyParsed]);

  // Fire the VAST impression pixel once, when playback actually starts.
  const handleVideoPlay = useCallback(() => {
    setStatus('ready');
    if (!impressionFiredRef.current && impressionUrl) {
      impressionFiredRef.current = true;
      new Image().src = impressionUrl;
    }
  }, [impressionUrl]);

  const handleVideoError = useCallback(() => {
    // A media-file error (e.g. expired CDN redirect) is not fatal — try the
    // VAST request once more so the visitor gets a fresh creative.
    if (mediaUrl) {
      loadVastAd()
        .then((parsed) => {
          const fresh = pickMediaFile(parsed.mediaFiles);
          if (fresh && fresh.url && fresh.url !== mediaUrl) {
            setMediaUrl(fresh.url);
          } else {
            setStatus('error');
          }
        })
        .catch(() => setStatus('error'));
    } else {
      setStatus('error');
    }
  }, [mediaUrl]);

  // Render nothing at all until opened — guarantees no overlay, black screen,
  // or spinner can ever appear on page load, scroll, or navigation.
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl bg-black rounded-2xl overflow-hidden shadow-2xl animate-scale-in">
        {/* Header with clear close button */}
        <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between p-3 bg-gradient-to-b from-black/70 to-transparent">
          <span className="text-white/80 text-xs font-medium px-2 py-1 rounded bg-black/40" dir="ltr">
            اشتہار
          </span>
          <button
            onClick={onClose}
            aria-label="بند کریں"
            className="w-9 h-9 rounded-full bg-white/90 hover:bg-white text-gray-800 flex items-center justify-center shadow-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video area — responsive 16:9 on mobile and desktop */}
        <div className="aspect-video bg-black flex items-center justify-center">
          {status === 'loading' && (
            <div className="flex flex-col items-center gap-3 text-white/80">
              <Loader2 className="w-10 h-10 animate-spin" />
              <span className="font-urdu text-sm">اشتہار لوڈ ہو رہا ہے...</span>
              <button
                onClick={onClose}
                className="font-urdu text-xs text-white/60 underline hover:text-white transition-colors"
              >
                بند کریں
              </button>
            </div>
          )}

          {(status === 'error' || status === 'unavailable') && (
            <div className="flex flex-col items-center gap-3 text-white/80 px-6 text-center">
              <AlertCircle className="w-10 h-10" />
              <span className="font-urdu text-sm">
                {status === 'unavailable'
                  ? 'ابھی کوئی اشتہار دستیاب نہیں۔ بعد میں دوبارہ کوشش کریں۔'
                  : 'ویڈیو لوڈ نہیں ہو سکی۔ براہ کرم دوبارہ کوشش کریں۔'}
              </span>
              <div className="flex items-center gap-3 mt-1">
                <button
                  onClick={() => {
                    setStatus('loading');
                    loadVastAd()
                      .then((parsed) => applyParsed(parsed))
                      .catch(() => setStatus('error'));
                  }}
                  className="px-5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-urdu text-sm font-bold transition-colors"
                >
                  دوبارہ کوشش کریں
                </button>
                <button
                  onClick={onClose}
                  className="px-5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white/90 font-urdu text-sm font-bold transition-colors"
                >
                  بند کریں
                </button>
              </div>
            </div>
          )}

          {/* Video mounts as soon as the media URL resolves; browsers block
              sound-autoplay, so we try muted autoplay and surface a clear
              tap-to-play overlay if the browser refuses. */}
          {mediaUrl && status !== 'error' && status !== 'unavailable' && (
            <div className="relative w-full h-full">
              <video
                ref={videoRef}
                src={mediaUrl}
                className="w-full h-full object-contain"
                controls
                playsInline
                autoPlay
                muted
                onPlaying={handleVideoPlay}
                onError={handleVideoError}
              />
              <button
                onClick={() => {
                  const v = videoRef.current;
                  if (v) {
                    v.muted = false;
                    v.play().catch(() => {
                      // Sound-blocked — stay muted and keep native controls.
                    });
                  }
                }}
                className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-black/60 hover:bg-black/80 text-white font-urdu text-xs font-bold transition-colors"
                aria-label="آواز کھولیں"
              >
                آواز کھولیں
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
