import AdsterraAd from '@/components/AdsterraAd';

// Adsterra 728x90 — horizontal banner below the header on every public page.
// Scales down on small screens instead of overflowing (728px max width).
export default function AdTopBanner() {
  return (
    <div className="w-full bg-white/60 border-b border-green-50 py-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center overflow-x-hidden">
          <div className="w-full max-w-[728px]">
            <AdsterraAd
              adKey="e39646c47c4e826e070155747adf661b"
              width={728}
              height={90}
              className="w-full [&>div]:!max-w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
