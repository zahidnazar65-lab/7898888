import AdsterraAd from '@/components/AdsterraAd';

// Adsterra 160x600 — vertical banner, desktop (lg+) only, fixed beside the
// main content so it never overlaps or squeezes the page on mobile.
export default function AdSideBanner() {
  return (
    <aside
      className="hidden xl:flex flex-col items-center gap-4 py-8"
      aria-hidden="true"
    >
      <div className="sticky top-24">
        <AdsterraAd adKey="a3ddd869c312b962af469b56306d748e" width={160} height={600} />
      </div>
    </aside>
  );
}
